"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

/**
 * Isolates a single landing-page section: if it throws, the rest of the page
 * keeps rendering instead of the whole route going blank.
 */
export class SectionBoundary extends Component<
  { children: ReactNode; name?: string },
  { failed: boolean }
> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[SOLVÉ] section "${this.props.name ?? "unknown"}" failed`, error, info);
  }

  override render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}
