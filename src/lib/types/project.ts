// =============================================================================
// FreeProjectz — Project Type Definitions
// =============================================================================

export interface ProjectImage {
  fileName: string;
  s3Key: string;
  s3Url: string;
}

export interface MetaTags {
  title: string;
  description: string;
  abstract: string;
  keywords: string;
}

/** Full project record returned by single-item endpoints */
export interface Project {
  ProjectID: string;
  nid: number;
  title: string;
  slug: string;
  urlAlias: string;
  frontend: string;
  database: string;
  projectType: string;
  price: number;
  discountedPrice: number;
  discount: number;
  youtubeVideoId?: string;
  shortDescription: string;
  bodyS3Key: string;
  images: ProjectImage[];
  metaTags: MetaTags;
  tags: string[];
  projectContent?: string;
  createdAt: string;
  updatedAt: string;
}

/** Lightweight project returned by list endpoints */
export interface ProjectListItem {
  ProjectID: string;
  title: string;
  slug: string;
  projectType: string;
  frontend: string;
  database: string;
  price: number;
  discountedPrice: number;
  projectImage: string | null;
}
