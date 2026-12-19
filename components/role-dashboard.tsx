'use client';
import {OverviewPage} from './overview-page';
export function RoleDashboard({role}:{role:'manager'|'admin'}){return <OverviewPage role={role}/>}
