export type sideBarChildrenType = {
  label: string;
  href: string;
  icon: React.ReactNode;

  //   moduleIdentifier?: string;
};

export type barGroupType = {
  label: string;
  children: sideBarChildrenType[];
};
