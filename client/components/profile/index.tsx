"use client";

import type { PublicProfile } from "@/lib/api";
import ClassicTemplate from "./ClassicTemplate";
import CoachTemplate from "./CoachTemplate";
import CreatorTemplate from "./CreatorTemplate";
import DeveloperTemplate from "./DeveloperTemplate";
import PhotographerTemplate from "./PhotographerTemplate";
import RestaurantTemplate from "./RestaurantTemplate";
import SellerTemplate from "./SellerTemplate";
import VideoEditorTemplate from "./VideoEditorTemplate";

export default function ProfileTemplate({ profile }: { profile: PublicProfile }) {
  switch (profile.profileType) {
    case "developer":
      return <DeveloperTemplate profile={profile} />;
    case "creator":
      return <CreatorTemplate profile={profile} />;
    case "photographer":
      return <PhotographerTemplate profile={profile} />;
    case "coach":
      return <CoachTemplate profile={profile} />;
    case "video-editor":
      return <VideoEditorTemplate profile={profile} />;
    case "seller":
      return <SellerTemplate profile={profile} />;
    case "restaurant":
      return <RestaurantTemplate profile={profile} />;
    default:
      return <ClassicTemplate profile={profile} />;
  }
}
