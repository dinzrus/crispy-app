import { useMemo, type ReactElement } from 'react';
import { Navigate } from 'react-router';

import { Loading } from '#components/loading';

import HomePage from './home/index.js';
import { useRouteTree } from '../routing/route-context.js';
import {
  firstNavigationPage,
  useRouteNavigation,
} from '../routing/route-navigation.js';

/**
 * `/`: sends a signed-in person straight to the first page their permissions let them open, so the application
 * starts on its work rather than on an introduction. The expense book is the only business page today, so that is
 * Expenses for anyone holding its grant.
 *
 * When nothing is open to the viewer — every business page denied, for example — the introduction renders instead.
 * `/` is the one route outside page authorization, so it must always have something to show; redirecting into a
 * denied page would leave the person on a blank screen.
 */
export default function LandingPage(): ReactElement {
  const routes = useRouteTree();
  const { items, loading } = useRouteNavigation(routes);
  const target = useMemo(() => firstNavigationPage(items), [items]);
  if (loading) return <Loading />;
  if (target) return <Navigate replace to={target.path} />;
  return <HomePage />;
}
