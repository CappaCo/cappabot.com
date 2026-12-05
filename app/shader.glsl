precision mediump float;

uniform float uTime;
uniform vec2 uResolution;

// Hash function
float hash(vec3 p) {
    p = fract(p * 3.14159 + vec3(0.1, 0.2, 0.4));
    p *= 2.6;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

// 3D value noise
float noise3d(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);

    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash(i + vec3(1.0, 1.0, 0.0));

    float n001 = hash(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);

    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);

    return mix(nxy0, nxy1, f.z);
}

float fbm(vec3 p) {
    float value = 0.0;
    float amp = 0.5;

    for (int i = 0; i < 4; i++) {
        value += amp * noise3d(p);
        p *= 2.0;
        p.z += sin(value * pow(float(i), 2.0));
        amp *= 0.5;
    }

    return value;
}

void main() {
    // Pixel coordinates (0 to resolution)
    vec2 pixel = gl_FragCoord.xy;

    // Normalized coordinates (-1 to 1)
    vec2 uv = (pixel / uResolution) * 2.0 - 1.0;

    // Aspect ratio correction
    vec2 aspectUV = uv;
    aspectUV.x *= uResolution.x / uResolution.y;

    // Noise cell size in canvas pixels
    float cell_size = pow(2.0, 9.8);

    float n = fbm(vec3(
        pixel / cell_size,
        uTime * 0.05 - 1000.0
    ));

    float bands = 3.0;

    n = pow(n, 2.0) * 3.0;

    float nbase = floor(n * bands) / bands;

    n *= 0.5;
    n -= nbase;
    n += 0.3;

    vec3 color = mix(vec3(0.0), vec3(1.0), n);

    gl_FragColor = vec4(color, 1.0);
}
