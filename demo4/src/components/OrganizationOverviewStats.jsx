import parse from 'html-react-parser';
import { iconNodes } from '../icons.js';

const number = value => value == null ? '—' : value.toLocaleString('zh-CN');
function StatIcon({ name }) {
  if (name === 'chart') return <img className="stat-chart-icon" src="assets/figma-858/db73d.svg" alt="" />;
  return <svg className="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{parse(iconNodes[name])}</svg>;
}
export function OrganizationOverviewStats({ stats }) {
  if (!stats) return null;
  const metrics = [
    { label: '当前实验人数', icon: 'users', value: stats.experimenters, unit: '人', detail: `团队共 ${number(stats.members)} 位成员`, page: 'members' },
    { label: '运行中的项目', icon: 'project', value: stats.runningProjects, unit: '个', detail: `共 ${number(stats.projects)} 个项目`, page: 'projects' },
    { label: '进行中的实验', icon: 'chart', value: stats.runningExperiments, unit: '次' },
  ];
  return <section className="overview-stat-strip" aria-label="组织使用情况">
    {metrics.map(metric => <div className="overview-stat" key={metric.label}>
      <div className="overview-stat-label"><StatIcon name={metric.icon} />{metric.label}{metric.page && <button data-action="nav" data-page={metric.page} aria-label={`查看${metric.label}`}><StatIcon name="arrowUpRight" /></button>}</div>
      <div className="overview-stat-number"><strong>{number(metric.value)}</strong><span>{metric.unit}</span></div>
      {metric.detail && <p>{metric.detail}</p>}
    </div>)}
    <button className="overview-refresh" data-action="refreshOverview" aria-label="刷新使用情况" title="刷新使用情况"><StatIcon name="refresh" /></button>
  </section>;
}
