export type ReactChildren = {
  children: React.ReactNode;
};

export type Project = {
  title: string;
  link: string;
  youtube?: string;
  status:
    | "In Progress"
    | "Released"
    | "Archived"
    | "Repository"
    | "Under Construction"
    | "Active";
  description: string;
  tags: string[];
};

export type TravelVideo = {
  title: string;
  videoId: string;
  tags: string[];
};

export type Announcement = {
  date: string;
  title: string;
  body?: string;
  link?: string;
};
