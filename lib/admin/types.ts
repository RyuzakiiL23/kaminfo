export type ActionResult = { error?: string };

export type EntityRow = {
  id: number;
  name: string;
  description: string;
  image1: string; // public URL
  image2: string | null;
  productCount: number;
  extra?: string; // shown as a badge in the optional extra column
  parentId?: number; // subcategories: id of the category
  active?: boolean; // promotions
};

export type SelectOption = { id: number; name: string };