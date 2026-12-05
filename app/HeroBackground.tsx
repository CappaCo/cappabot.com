"use client";

import { useEffect, useRef } from "react";
import fsSource from "./shader.glsl";

const vsSource = `
attribute vec2 aVertexPosition;

void main() {
    gl_Position = vec4(aVertexPosition, 0.0, 1.0);
}
`;

export function HeroBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        return setUpCanvas(canvas);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="block w-full h-full"
        />
    );
}

function setUpCanvas(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl");

    if (!gl) {
        console.error("WebGL not available");
        return;
    }

    // Create shaders and program
    const program = initShaderProgram(gl, vsSource, fsSource);

    const positionLocation = gl.getAttribLocation(
        program,
        "aVertexPosition",
    );

    const timeLocation = gl.getUniformLocation(
        program,
        "uTime",
    );

    const resolutionLocation = gl.getUniformLocation(
        program,
        "uResolution",
    );

    // Fullscreen quad
    const positionBuffer = gl.createBuffer();

    if (!positionBuffer) {
        gl.deleteProgram(program);
        return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);

    gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([
            -1,
            -1,
            1,
            -1,
            -1,
            1,
            1,
            1,
        ]),
        gl.STATIC_DRAW,
    );

    gl.useProgram(program);

    gl.enableVertexAttribArray(positionLocation);

    gl.vertexAttribPointer(
        positionLocation,
        2,
        gl.FLOAT,
        false,
        0,
        0,
    );

    // Render animation
    let animationFrame: number;

    function render(time: number) {
        if (gl === null) return;

        gl.viewport(0, 0, canvas.width, canvas.height);

        gl.useProgram(program);

        // Time in seconds
        gl.uniform1f(timeLocation, time * 0.001);

        // Canvas resolution in physical pixels
        gl.uniform2f(
            resolutionLocation,
            canvas.width,
            canvas.height,
        );

        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        animationFrame = requestAnimationFrame(render);
    }

    // Resize canvas to match displayed size
    function resize() {
        if (gl === null) return;

        const dpr = globalThis.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();

        const width = Math.round(rect.width * dpr);
        const height = Math.round(rect.height * dpr);

        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
        }

        gl.viewport(0, 0, canvas.width, canvas.height);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    resize();

    animationFrame = requestAnimationFrame(render);

    return () => {
        cancelAnimationFrame(animationFrame);

        resizeObserver.disconnect();

        gl.deleteBuffer(positionBuffer);
        gl.deleteProgram(program);
    };
}

// Shader initialization
function initShaderProgram(
    gl: WebGLRenderingContext,
    vsSource: string,
    fsSource: string,
) {
    const vertexShader = loadShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(gl, gl.FRAGMENT_SHADER, fsSource);

    const program = gl.createProgram();

    if (!program) {
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        throw new Error("Could not create shader program");
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const error = gl.getProgramInfoLog(program);

        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);

        throw new Error(error ?? "Shader linking failed");
    }

    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);

    return program;
}

function loadShader(
    gl: WebGLRenderingContext,
    type: number,
    source: string,
) {
    const shader = gl.createShader(type);

    if (!shader) throw new Error("Could not create shader");

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const error = gl.getShaderInfoLog(shader);

        gl.deleteShader(shader);

        throw new Error(error ?? "Shader compilation failed");
    }

    return shader;
}
