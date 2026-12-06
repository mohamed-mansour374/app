export interface UserSummary {
  _id: string;
}

export interface UserProfileType {
  _id: string;
  id: string;
  name: string;
  username: string;
  email: string;
  gender: "male" | "female";
  dateOfBirth: string;
  photo: string;
  cover: string;
  followers: UserSummary[];
  following: UserSummary[];
  bookmarksCount: number;
  followersCount: number;
  followingCount: number;
  createdAt: string;
  passwordChangedAt?: string;
}