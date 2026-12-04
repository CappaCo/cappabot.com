"use client";

import { useEffect, useRef } from "react";

// TODO: replace these constants with file imports?

const vsSource = `
attribute vec2 position;

void main() {
    gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fsSource = `
precision mediump float;

void main() {
    float gradient = gl_FragCoord.x / gl_FragCoord.w;
    gl_FragColor = vec4(
        gradient,
        gradient,
        gradient,
        1.0
    );
}
`;

export function HeroBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(function canvasInit() {
        console.log("init canvas...");
        const canvas = canvasRef.current;
        if (canvas === null) return;

        const gl = canvas.getContext("webgl");

        if (gl === null) {
            console.error("WebGL not available");
            return;
        }

        gl.clearColor(0.0, 0.0, 0.0, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        return () => {
            console.log("uninit canvas...");
        };
    });

    return <canvas className="w-full h-full" ref={canvasRef}></canvas>;
}

//
// Initialize a shader program, so WebGL knows how to draw our data
//
function initShaderProgram(
    gl: WebGLRenderingContext,
    vsSource: string,
    fsSource: string,
) {
    const vertexShader = loadShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(gl, gl.FRAGMENT_SHADER, fsSource);

    const shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);

    if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) {
        throw Error(gl.getProgramInfoLog(shaderProgram) ?? "");
    }

    return shaderProgram;
}

function loadShader(gl: WebGLRenderingContext, type: GLenum, source: string) {
    const shader = gl.createShader(type);

    if (shader === null) {
        throw Error("shader was null in loadShader");
    }

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const error = Error(gl.getShaderInfoLog(shader) ?? "");
        gl.deleteShader(shader);
        throw error;
    }

    return shader;
}
