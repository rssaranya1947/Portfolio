declare module "threejs-components/build/cursors/tubes1.min.js" {
  export interface TubesCursorOptions {
    bloom?:
      | false
      | {
          threshold?: number;
          strength?: number;
          radius?: number;
        };
    sleepRadiusX?: number;
    sleepRadiusY?: number;
    sleepTimeScale1?: number;
    sleepTimeScale2?: number;
    tubes?: {
      count?: number;
      colors?: string[];
      minRadius?: number;
      maxRadius?: number;
      lerp?: number;
      noise?: number;
      material?: {
        metalness?: number;
        roughness?: number;
      };
      lights?: {
        intensity?: number;
        colors?: string[];
      };
    };
  }

  export interface TubesCursorInstance {
    tubes?: {
      setColors: (colors: string[]) => void;
      setLightsColors: (colors: string[]) => void;
    };
    dispose: () => void;
  }

  export default function TubesCursor(
    canvas: HTMLCanvasElement,
    options?: TubesCursorOptions
  ): TubesCursorInstance;
}
