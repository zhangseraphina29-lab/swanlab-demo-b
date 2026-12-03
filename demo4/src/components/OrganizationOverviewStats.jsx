import parse from 'html-react-parser';
import { iconNodes } from '../icons.js';

const number = value => value == null ? '—' : value.toLocaleString('zh-CN');
function StatIcon({ name }) {
  return <svg className="qingicon" viewBox="0 0 24 24" fill="none" aria-hidden="true">{parse(iconNodes[name])}</svg>;
}
function LiveNumber({ value }) {
  return <span title={value == null ? '暂无实时统计数据' : undefined}>{number(value)}</span>;
}

export function OrganizationOverviewStats({ stats }) {
  if (!stats) return null;
  return (
    <section className="org-management-stats" aria-label="组织管理统计">
      <article className="org-summary-card org-usage-card">
        <div className="org-summary-body">
          <dl className="org-activity-metrics">
            <div><dt>当前实验人数</dt><dd><LiveNumber value={stats.experimenters} /><span className="org-metric-unit"> 人</span></dd><small>当前 {number(stats.members)} 位成员</small></div>
            <div><dt><button type="button" data-action="nav" data-page="projectAdmin">进行中的项目 <StatIcon name="arrowUpRight" /></button></dt><dd><LiveNumber value={stats.runningProjects} /><span className="org-metric-unit"> 个</span></dd><small>共 {number(stats.projects)} 个项目</small></div>
            <div><dt>进行中的实验</dt><dd><LiveNumber value={stats.runningExperiments} /><span className="org-metric-unit"> 次</span></dd><small>共 {number(stats.totalExperiments)} 次实验</small></div>
          </dl>
        </div>
      </article>
      <article className="org-summary-card org-member-summary">
        <div className="org-summary-body">
          <header><h3>成员协作</h3><button className="org-summary-icon" type="button" data-action="nav" data-page="members" aria-label="查看成员统计面板" title="查看成员统计面板"><StatIcon name="arrowUpRight" /></button></header>
          <div className="org-summary-numbers"><strong>{number(stats.members)}<small> 位组织成员</small></strong><span>管理员：<b>{number(stats.administrators)}</b></span></div>
          <p className="org-member-caption">邀请协作者，一起完成实验与研究</p>
          <button className="org-member-invite" type="button" data-action="invite"><StatIcon name="userPlus" /> 邀请成员</button>
          <button className="org-member-manage" type="button" data-action="nav" data-page="members">管理成员 →</button>
        </div>
      </article>
    </section>
  );
}
