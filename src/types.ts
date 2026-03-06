export interface Adjustments {
  brightness: number;
  contrast: number;
  filter: string;
}

export interface Layout {
  aspect_ratio: string;
  width: number;
  height: number;
}

export interface Meta {
  title: string;
  alt: string;
}

export interface PublishPayload {
  adjustments: Adjustments;
  layout: Layout;
  meta: Meta;
}
