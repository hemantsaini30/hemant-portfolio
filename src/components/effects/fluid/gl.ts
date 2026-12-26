// Small WebGL2 helpers. Creation functions throw; the simulation turns that into "no smoke".

export type Target = {
  texture: WebGLTexture;
  framebuffer: WebGLFramebuffer;
  width: number;
  height: number;
};

/** A pair of targets so a pass can read the last result while writing the next. */
export type DoubleTarget = {
  read: Target;
  write: Target;
  swap: () => void;
};

export type Program = {
  handle: WebGLProgram;
  uniform: (name: string) => WebGLUniformLocation | null;
};

/** Returns null without WebGL2 or without renderable float textures. */
export function getContext(canvas: HTMLCanvasElement): WebGL2RenderingContext | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) return null;

  const floatTargets =
    gl.getExtension("EXT_color_buffer_float") ?? gl.getExtension("EXT_color_buffer_half_float");
  return floatTargets ? gl : null;
}

function compile(gl: WebGL2RenderingContext, type: GLenum, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not create a shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

export function createProgram(gl: WebGL2RenderingContext, vertex: string, fragment: string): Program {
  const handle = gl.createProgram();
  const shaders = [
    compile(gl, gl.VERTEX_SHADER, vertex),
    compile(gl, gl.FRAGMENT_SHADER, fragment),
  ];
  shaders.forEach((shader) => gl.attachShader(handle, shader));
  gl.linkProgram(handle);
  // flagged for deletion; freed together with the program
  shaders.forEach((shader) => gl.deleteShader(shader));
  if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(handle) ?? "Could not link a program");
  }

  const locations = new Map<string, WebGLUniformLocation | null>();
  return {
    handle,
    uniform(name) {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(handle, name));
      return locations.get(name) ?? null;
    },
  };
}

export function createTarget(gl: WebGL2RenderingContext, width: number, height: number): Target {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);

  const framebuffer = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    throw new Error("Float render targets are not supported");
  }
  return { texture, framebuffer, width, height };
}

/** Grid with `resolution` cells on the shorter side. */
export function gridSize(resolution: number, aspect: number): [number, number] {
  return aspect > 1
    ? [Math.round(resolution * aspect), resolution]
    : [resolution, Math.round(resolution / aspect)];
}

export function createDoubleTarget(
  gl: WebGL2RenderingContext,
  width: number,
  height: number,
): DoubleTarget {
  const pair: DoubleTarget = {
    read: createTarget(gl, width, height),
    write: createTarget(gl, width, height),
    swap() {
      [pair.read, pair.write] = [pair.write, pair.read];
    },
  };
  return pair;
}

export function deleteTarget(gl: WebGL2RenderingContext, target: Target) {
  gl.deleteTexture(target.texture);
  gl.deleteFramebuffer(target.framebuffer);
}

/** Draws the full-screen triangle into a target, or onto the canvas when null. */
export function draw(gl: WebGL2RenderingContext, target: Target | null) {
  gl.bindFramebuffer(gl.FRAMEBUFFER, target?.framebuffer ?? null);
  gl.viewport(
    0,
    0,
    target?.width ?? gl.drawingBufferWidth,
    target?.height ?? gl.drawingBufferHeight,
  );
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

export function bindTexture(
  gl: WebGL2RenderingContext,
  location: WebGLUniformLocation | null,
  target: Target,
  unit: number,
) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, target.texture);
  gl.uniform1i(location, unit);
}
