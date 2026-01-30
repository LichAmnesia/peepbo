declare module 'screenshot-desktop' {
  interface ScreenshotOptions {
    filename?: string;
    format?: string;
    linuxLibrary?: 'scrot' | 'imagemagick' | 'gnome-screenshot';
    screen?: string;
  }

  function screenshot(options?: ScreenshotOptions): Promise<string>;
  
  namespace screenshot {
    function listDisplays(): Promise<Array<{ id: string; name: string; top: number; right: number; bottom: number; left: number }>>;
    function all(): Promise<string[]>;
  }

  export = screenshot;
}
