"use client";

import { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_PROFILE,
  loadProfile,
  saveProfile,
  type Profile,
} from "@/lib/profile";

export function useProfile() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProfile(loadProfile());
    setLoaded(true);
  }, []);

  const updateProfile = useCallback((patch: Partial<Profile> | ((p: Profile) => Profile)) => {
    setProfile((prev) => {
      const next = typeof patch === "function" ? patch(prev) : { ...prev, ...patch };
      saveProfile(next);
      return next;
    });
  }, []);

  return { profile, loaded, updateProfile, setProfile: updateProfile };
}
