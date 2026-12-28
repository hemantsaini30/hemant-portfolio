import * as config from "./config";
import {
  bindTexture,
  createDoubleTarget,
  createProgram,
  createTarget,
  deleteTarget,
  draw,
  getContext,
  gridSize,
  type DoubleTarget,
  type Program,
  type Target,
} from "./gl";
import * as shaders from "./shaders";

export type Splat = {
  x: number; // uv, origin bottom left
  y: number;
  velocityX: number;
  velocityY: number;
  color: [number, number, number];
  density: number;
};

export type Simulation = {
  resize: () => void;
  splat: (splat: Splat) => void;
  step: (dt: number) => void;
  render: () => void;
  clear: () => void;
  dispose: () => void;
};

type Fields = {
  velocity: DoubleTarget;
  dye: DoubleTarget;
  pressure: DoubleTarget;
  curl: Target;
  divergence: Target;
};

function build(gl: WebGL2RenderingContext, canvas: HTMLCanvasElement): Simulation {
  const program = (fragment: string) => createProgram(gl, shaders.VERTEX, fragment);
  const programs = {
    splat: program(shaders.SPLAT),
    advection: program(shaders.ADVECTION),
    curl: program(shaders.CURL),
    vorticity: program(shaders.VORTICITY),
    divergence: program(shaders.DIVERGENCE),
    scale: program(shaders.SCALE),
    pressure: program(shaders.PRESSURE),
    gradient: program(shaders.GRADIENT_SUBTRACT),
    display: program(shaders.DISPLAY),
  };
  let fields: Fields | null = null;
  let aspect = 1;

  function all({ velocity, dye, pressure, curl, divergence }: Fields): Target[] {
    const pairs = [velocity, dye, pressure].flatMap(({ read, write }) => [read, write]);
    return [...pairs, curl, divergence];
  }

  /** Selects a program and sets the cell size of the grid it reads. */
  function bindProgram({ handle, uniform }: Program, grid: Target) {
    gl.useProgram(handle);
    gl.uniform2f(uniform("uTexel"), 1 / grid.width, 1 / grid.height);
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, config.MAX_DEVICE_PIXEL_RATIO);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (fields && canvas.width === width && canvas.height === height) return;

    canvas.width = width;
    canvas.height = height;
    aspect = width / height;

    if (fields) all(fields).forEach((target) => deleteTarget(gl, target));
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const sim = gridSize(touch ? config.TOUCH_SIM_RESOLUTION : config.SIM_RESOLUTION, aspect);
    const dye = gridSize(touch ? config.TOUCH_DYE_RESOLUTION : config.DYE_RESOLUTION, aspect);
    fields = {
      velocity: createDoubleTarget(gl, ...sim),
      pressure: createDoubleTarget(gl, ...sim),
      curl: createTarget(gl, ...sim),
      divergence: createTarget(gl, ...sim),
      dye: createDoubleTarget(gl, ...dye),
    };
  }

  /** Adds onto the current field, touching only the pixels the splat can reach. */
  function addSplat({ read }: DoubleTarget, x: number, y: number, value: number[]) {
    const { handle, uniform } = programs.splat;
    gl.useProgram(handle);
    gl.uniform2f(uniform("uPoint"), x, y);
    gl.uniform4fv(uniform("uValue"), value);
    gl.uniform1f(uniform("uAspect"), aspect);
    gl.uniform1f(uniform("uRadius"), config.SPLAT_RADIUS);

    const reach = 3 * Math.sqrt(config.SPLAT_RADIUS);
    gl.enable(gl.SCISSOR_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.scissor(
      Math.floor((x - reach / aspect) * read.width),
      Math.floor((y - reach) * read.height),
      Math.ceil(((2 * reach) / aspect) * read.width),
      Math.ceil(2 * reach * read.height),
    );
    draw(gl, read);
    gl.disable(gl.BLEND);
    gl.disable(gl.SCISSOR_TEST);
  }

  function advect(
    velocity: DoubleTarget,
    source: DoubleTarget,
    dt: number,
    dissipation: number,
    limit = 0,
  ) {
    bindProgram(programs.advection, velocity.read);
    const { uniform } = programs.advection;
    bindTexture(gl, uniform("uVelocity"), velocity.read, 0);
    bindTexture(gl, uniform("uSource"), source.read, 1);
    gl.uniform1f(uniform("uDt"), dt);
    gl.uniform1f(uniform("uDissipation"), dissipation);
    gl.uniform1f(uniform("uLimit"), limit);
    draw(gl, source.write);
    source.swap();
  }

  function step(dt: number) {
    if (!fields) return;
    const { velocity, dye, pressure, curl, divergence } = fields;

    bindProgram(programs.curl, velocity.read);
    bindTexture(gl, programs.curl.uniform("uVelocity"), velocity.read, 0);
    draw(gl, curl);

    bindProgram(programs.vorticity, velocity.read);
    bindTexture(gl, programs.vorticity.uniform("uVelocity"), velocity.read, 0);
    bindTexture(gl, programs.vorticity.uniform("uCurl"), curl, 1);
    gl.uniform1f(programs.vorticity.uniform("uStrength"), config.CURL_STRENGTH);
    gl.uniform1f(programs.vorticity.uniform("uDt"), dt);
    draw(gl, velocity.write);
    velocity.swap();

    bindProgram(programs.divergence, velocity.read);
    bindTexture(gl, programs.divergence.uniform("uVelocity"), velocity.read, 0);
    draw(gl, divergence);

    // keep part of last frame's pressure as a starting guess
    bindProgram(programs.scale, velocity.read);
    bindTexture(gl, programs.scale.uniform("uSource"), pressure.read, 0);
    gl.uniform1f(programs.scale.uniform("uScale"), config.PRESSURE_DECAY);
    draw(gl, pressure.write);
    pressure.swap();

    bindProgram(programs.pressure, velocity.read);
    bindTexture(gl, programs.pressure.uniform("uDivergence"), divergence, 1);
    for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) {
      bindTexture(gl, programs.pressure.uniform("uPressure"), pressure.read, 0);
      draw(gl, pressure.write);
      pressure.swap();
    }

    bindProgram(programs.gradient, velocity.read);
    bindTexture(gl, programs.gradient.uniform("uPressure"), pressure.read, 0);
    bindTexture(gl, programs.gradient.uniform("uVelocity"), velocity.read, 1);
    draw(gl, velocity.write);
    velocity.swap();

    advect(velocity, velocity, dt, config.VELOCITY_DISSIPATION);
    advect(velocity, dye, dt, config.DENSITY_DISSIPATION, config.MAX_DENSITY);
  }

  resize();

  return {
    resize,
    step,
    splat({ x, y, velocityX, velocityY, color: [r, g, b], density }) {
      if (!fields) return;
      addSplat(fields.velocity, x, y, [velocityX, velocityY, 0, 0]);
      addSplat(fields.dye, x, y, [r * density, g * density, b * density, density]);
    },
    render() {
      if (!fields) return;
      const { uniform } = programs.display;
      bindProgram(programs.display, fields.dye.read);
      bindTexture(gl, uniform("uDye"), fields.dye.read, 0);
      gl.uniform1f(uniform("uGain"), config.DENSITY_GAIN);
      gl.uniform1f(uniform("uMaxAlpha"), config.MAX_ALPHA);
      gl.uniform1f(uniform("uRelief"), config.RELIEF);
      draw(gl, null);
    },
    clear() {
      gl.clearColor(0, 0, 0, 0);
      const targets = fields ? all(fields).map((target) => target.framebuffer) : [];
      for (const framebuffer of [...targets, null]) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
    },
    // The context itself is kept: the same canvas is reused when the route is shown again.
    dispose() {
      this.clear();
      if (fields) all(fields).forEach((target) => deleteTarget(gl, target));
      Object.values(programs).forEach(({ handle }) => gl.deleteProgram(handle));
      fields = null;
    },
  };
}

/** Returns null when the browser cannot run the effect. */
export function createSimulation(canvas: HTMLCanvasElement): Simulation | null {
  const gl = getContext(canvas);
  if (!gl) return null;
  try {
    return build(gl, canvas);
  } catch {
    return null;
  }
}
