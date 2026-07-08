'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const ROUTE_STACK_KEY = 'shophop_route_stack';
const MAX_STACK_SIZE = 50;

function readStack(): string[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.sessionStorage.getItem(ROUTE_STACK_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

function writeStack(stack: string[]) {
  if (typeof window === 'undefined') {
    return;
  }

  window.sessionStorage.setItem(ROUTE_STACK_KEY, JSON.stringify(stack.slice(-MAX_STACK_SIZE)));
}

export function getPreviousRoute(): string | null {
  const stack = readStack();
  if (stack.length < 2) {
    return null;
  }
  return stack[stack.length - 2] ?? null;
}

export function popToPreviousRoute(): string | null {
  const stack = readStack();
  if (stack.length < 2) {
    return null;
  }

  stack.pop();
  writeStack(stack);
  return stack[stack.length - 1] ?? null;
}

export default function RouteHistoryTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) {
      return;
    }

    const stack = readStack();
    const last = stack[stack.length - 1];

    if (last === pathname) {
      return;
    }

    const secondLast = stack[stack.length - 2];

    // Collapse A -> B -> A into A to prevent ping-pong navigation loops.
    if (secondLast === pathname) {
      stack.pop();
      writeStack(stack);
      return;
    }

    stack.push(pathname);
    writeStack(stack);
  }, [pathname]);

  return null;
}
