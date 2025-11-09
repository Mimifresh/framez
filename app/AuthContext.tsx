import { ClerkProvider, useAuth } from "@clerk/clerk-expo";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import Constants from 'expo-constants';
import React, { ReactNode } from "react";

// Prefer runtime values from Expo config (Constants.expoConfig.extra).
// Fall back to process.env for build-time injection.
const expoExtra = (Constants.expoConfig && (Constants.expoConfig as any).extra) || (Constants.manifest && (Constants.manifest as any).extra) || {};

const CONVEX_URL = expoExtra.convexUrl || process.env.CONVEX_URL;
const CLERK_PUBLISHABLE_KEY = expoExtra.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY || process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!CONVEX_URL || !CLERK_PUBLISHABLE_KEY) {
  throw new Error("Missing Convex URL or Clerk Publishable Key. Add them to app.json -> expo.extra or set env vars for your build.");
}

const convex = new ConvexReactClient(CONVEX_URL as string);

//provider component
export default function ConvexClientProvider({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      {/* This provider connects Clerk to Convex.
        It uses the useAuth hook to get the logged-in user's token
        and automatically authenticates all Convex requests.
      */}
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        {children}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}