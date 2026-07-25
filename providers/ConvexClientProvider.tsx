"use client";

import { ClerkProvider, useAuth } from '@clerk/nextjs';
import React from 'react';
import { ConvexProviderWithClerk } from 'convex/react-clerk';
import { Authenticated, Unauthenticated, AuthLoading, ConvexReactClient } from 'convex/react';
import LoadingLogo from '@/components/shared/loadingLogo';

type Props = {
  children: React.ReactNode;
};

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL || "";
const client = new ConvexReactClient(convexUrl);

const ConvexClientProvider = ({ children }: Props) => {
  return (
    <ClerkProvider>
      <ConvexProviderWithClerk useAuth={useAuth} client={client}>
        {/* Shown while checking authentication status */}
        <AuthLoading>
          <LoadingLogo />
        </AuthLoading>

        {/* Shown when user IS logged in */}
        <Authenticated>
          {children}
        </Authenticated>

        {/* Shown when user IS NOT logged in */}
        <Unauthenticated>
          {children}
        </Unauthenticated>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
};

export default ConvexClientProvider;