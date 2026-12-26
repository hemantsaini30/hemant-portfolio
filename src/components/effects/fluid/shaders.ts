// Stable-fluids passes (WebGL2). `uTexel` is the size of one velocity cell in uv units.

/** One triangle that covers the screen; needs no vertex buffer. */
export const VERTEX = `#version 300 es
out vec2 vUv;
void main() {
  vUv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(vUv * 2.0 - 1.0, 0.0, 1.0);
}`;

const HEADER = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
out vec4 outColor;
`;

const NEIGHBORS = `
  vec2 l = vUv - vec2(uTexel.x, 0.0);
  vec2 r = vUv + vec2(uTexel.x, 0.0);
  vec2 b = vUv - vec2(0.0, uTexel.y);
  vec2 t = vUv + vec2(0.0, uTexel.y);
`;

/** Drawn with additive blending, so it only outputs what the splat adds. */
export const SPLAT = `${HEADER}
uniform vec2 uPoint;
uniform vec4 uValue;
uniform float uAspect;
uniform float uRadius;
void main() {
  vec2 p = vUv - uPoint;
  p.x *= uAspect;
  outColor = exp(-dot(p, p) / uRadius) * uValue;
}`;

export const ADVECTION = `${HEADER}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uDt;
uniform float uDissipation;
uniform float uLimit; // ceiling for alpha; 0 = none
void main() {
  vec2 from = vUv - uDt * texture(uVelocity, vUv).xy * uTexel;
  vec4 value = texture(uSource, from);
  if (uLimit > 0.0 && value.a > uLimit) value *= uLimit / value.a;
  outColor = value / (1.0 + uDissipation * uDt);
}`;

export const CURL = `${HEADER}
uniform sampler2D uVelocity;
uniform vec2 uTexel;
void main() {${NEIGHBORS}
  float curl = texture(uVelocity, r).y - texture(uVelocity, l).y
    - texture(uVelocity, t).x + texture(uVelocity, b).x;
  outColor = vec4(0.5 * curl, 0.0, 0.0, 1.0);
}`;

export const VORTICITY = `${HEADER}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform vec2 uTexel;
uniform float uStrength;
uniform float uDt;
void main() {${NEIGHBORS}
  float center = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(
    abs(texture(uCurl, t).x) - abs(texture(uCurl, b).x),
    abs(texture(uCurl, r).x) - abs(texture(uCurl, l).x));
  force /= length(force) + 0.0001;
  force *= uStrength * center;
  force.y *= -1.0;
  vec2 velocity = texture(uVelocity, vUv).xy + force * uDt;
  outColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}`;

export const DIVERGENCE = `${HEADER}
uniform sampler2D uVelocity;
uniform vec2 uTexel;
void main() {${NEIGHBORS}
  vec2 center = texture(uVelocity, vUv).xy;
  float left = l.x < 0.0 ? -center.x : texture(uVelocity, l).x;
  float right = r.x > 1.0 ? -center.x : texture(uVelocity, r).x;
  float bottom = b.y < 0.0 ? -center.y : texture(uVelocity, b).y;
  float top = t.y > 1.0 ? -center.y : texture(uVelocity, t).y;
  outColor = vec4(0.5 * (right - left + top - bottom), 0.0, 0.0, 1.0);
}`;

export const SCALE = `${HEADER}
uniform sampler2D uSource;
uniform float uScale;
void main() {
  outColor = uScale * texture(uSource, vUv);
}`;

export const PRESSURE = `${HEADER}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform vec2 uTexel;
void main() {${NEIGHBORS}
  float sum = texture(uPressure, l).x + texture(uPressure, r).x
    + texture(uPressure, b).x + texture(uPressure, t).x;
  outColor = vec4(0.25 * (sum - texture(uDivergence, vUv).x), 0.0, 0.0, 1.0);
}`;

export const GRADIENT_SUBTRACT = `${HEADER}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
uniform vec2 uTexel;
void main() {${NEIGHBORS}
  vec2 gradient = vec2(
    texture(uPressure, r).x - texture(uPressure, l).x,
    texture(uPressure, t).x - texture(uPressure, b).x);
  outColor = vec4(texture(uVelocity, vUv).xy - 0.5 * gradient, 0.0, 1.0);
}`;

/**
 * Dye holds color * amount in rgb and amount in a. The amount is also read as a height field
 * and lit from the top left, which gives the smoke its liquid look. Output is premultiplied.
 */
export const DISPLAY = `${HEADER}
uniform sampler2D uDye;
uniform vec2 uTexel; // size of one dye cell
uniform float uGain;
uniform float uMaxAlpha;
uniform float uRelief;

float amount(float x, float y) {
  return min(texture(uDye, vUv + vec2(x, y) * uTexel).a, 1.0);
}

void main() {
  vec4 dye = texture(uDye, vUv);
  vec3 color = dye.rgb / max(dye.a, 0.0001);
  // mixed hues would average toward grey; keep the strongest channel full
  color /= max(max(color.r, max(color.g, color.b)), 0.001);

  vec3 normal = normalize(vec3(
    amount(-2.0, 0.0) - amount(2.0, 0.0),
    amount(0.0, -2.0) - amount(0.0, 2.0),
    uRelief));
  float slope = 1.0 - normal.z;
  float shine = pow(max(dot(normal, normalize(vec3(-0.4, 0.6, 0.7))), 0.0), 24.0);
  color *= 1.0 - 0.2 * slope;
  color = mix(color, vec3(1.0), 0.6 * shine);

  float alpha = uMaxAlpha * (1.0 - exp(-dye.a * uGain));
  alpha = min(alpha * (1.0 + 0.4 * slope), 1.0);
  outColor = vec4(color * alpha, alpha);
}`;
