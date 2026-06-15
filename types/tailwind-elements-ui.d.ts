export interface InitOptions {
  allowReinits?: boolean;
  checkOtherImports?: boolean;
}

export interface ComponentConstructor<T = unknown> {
  new (element: Element, config?: object, classes?: object): T;
  getInstance(element: Element): T | null;
  getOrCreateInstance(element: Element, config?: object): T;
  NAME: string;
}

export declare const Button: ComponentConstructor;
export declare const Carousel: ComponentConstructor;
export declare const Collapse: ComponentConstructor;
export declare const Dropdown: ComponentConstructor;
export declare const Input: ComponentConstructor;
export declare const Modal: ComponentConstructor;
export declare const Offcanvas: ComponentConstructor;
export declare const Popover: ComponentConstructor;
export declare const Ripple: ComponentConstructor;
export declare const ScrollSpy: ComponentConstructor;
export declare const Tab: ComponentConstructor;
export declare const Tooltip: ComponentConstructor;

export declare function init(
  components?: Record<string, ComponentConstructor>,
  options?: InitOptions
): void;

declare const tailwindElementsUi: {
  Button: typeof Button;
  Carousel: typeof Carousel;
  Collapse: typeof Collapse;
  Dropdown: typeof Dropdown;
  Input: typeof Input;
  Modal: typeof Modal;
  Offcanvas: typeof Offcanvas;
  Popover: typeof Popover;
  Ripple: typeof Ripple;
  ScrollSpy: typeof ScrollSpy;
  Tab: typeof Tab;
  Tooltip: typeof Tooltip;
  init: typeof init;
};

export default tailwindElementsUi;
