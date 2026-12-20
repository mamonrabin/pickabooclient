export type TSubCategory = {
  id: number;
  title: string;
};

export type TCategory = {
  id: number;
  category:string;
  title: string;
  subCategory: TSubCategory[];
};