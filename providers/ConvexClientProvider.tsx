"use client"
import { ClerkProvider } from '@clerk/nextjs';
import React from 'react'
import { useAuth } from '@clerk/nextjs';
import { ConvexProviderWithClerk } from 'convex/react-clerk';
import { ConvexReactClient } from 'convex/react';
type Props = {
    children : React.ReactNode;
}
const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL || "";
const client = new ConvexReactClient(convexUrl);
const ConvexClientProvider = ({children}: Props) => {
  return (
    <ClerkProvider>
        <ConvexProviderWithClerk useAuth={useAuth} client={client}>
            {children}
        </ConvexProviderWithClerk>
    </ClerkProvider>
  )
}

export default ConvexClientProvider