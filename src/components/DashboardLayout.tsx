import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { StyleConfig } from '../data/styles';
import './DashboardLayout.css';

interface DashboardLayoutProps {
  style: StyleConfig;
  styleClass: string;
}

export default function DashboardLayout({ style, styleClass }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  return (
    <div className={`dashboard ${styleClass}`}>
      {/* 侧边栏 */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>{style.name}</h2>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <span className="icon">📊</span>
            <span className="label">Dashboard</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">📈</span>
            <span className="label">Analytics</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">👥</span>
            <span className="label">Users</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">⚙️</span>
            <span className="label">Settings</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">📁</span>
            <span className="label">Projects</span>
          </a>
          <a href="#" className="nav-item">
            <span className="icon">📝</span>
            <span className="label">Reports</span>
          </a>
        </nav>
      </aside>

      {/* 主内容区 */}
      <div className="main-content">
        {/* 顶部导航栏 */}
        <header className="top-navbar">
          <button 
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
          <div className="navbar-search">
            <input type="search" placeholder="Search..." />
          </div>
          <div className="navbar-actions">
            <button className="icon-btn">🔔</button>
            <button className="icon-btn">✉️</button>
            <div className="user-avatar">U</div>
          </div>
        </header>

        {/* 页面内容 */}
        <div className="page-content">
          {/* 返回主页按钮 */}
          <button 
            className="back-button"
            onClick={() => navigate('/')}
          >
            ← 返回主页
          </button>

          {/* 页面标题 */}
          <div className="page-header">
            <h1>{style.englishName}</h1>
            <p>{style.description}</p>
          </div>

          {/* 统计卡片 */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">Total Users</div>
              <div className="stat-value">12,458</div>
              <div className="stat-change positive">+12.5%</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Revenue</div>
              <div className="stat-value">$45,892</div>
              <div className="stat-change positive">+8.2%</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Active Projects</div>
              <div className="stat-value">38</div>
              <div className="stat-change negative">-2.4%</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Completion Rate</div>
              <div className="stat-value">94.5%</div>
              <div className="stat-change positive">+3.1%</div>
            </div>
          </div>

          {/* 图表区域 */}
          <div className="charts-section">
            <div className="chart-card large">
              <h3>Performance Overview</h3>
              <div className="chart-placeholder">
                <div className="bar-chart">
                  <div className="bar" style={{ height: '60%' }}></div>
                  <div className="bar" style={{ height: '80%' }}></div>
                  <div className="bar" style={{ height: '45%' }}></div>
                  <div className="bar" style={{ height: '90%' }}></div>
                  <div className="bar" style={{ height: '70%' }}></div>
                  <div className="bar" style={{ height: '85%' }}></div>
                </div>
              </div>
            </div>
            <div className="chart-card small">
              <h3>Traffic Sources</h3>
              <div className="pie-chart">
                <div className="pie-segment" style={{ '--percentage': 40 } as React.CSSProperties}>40%</div>
                <div className="pie-info">Direct: 40%</div>
                <div className="pie-info">Social: 35%</div>
                <div className="pie-info">Search: 25%</div>
              </div>
            </div>
          </div>

          {/* 数据表格 */}
          <div className="table-section">
            <h3>Recent Activities</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Action</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#001</td>
                  <td>John Doe</td>
                  <td>Created Project</td>
                  <td>2025-10-31</td>
                  <td><span className="badge success">Active</span></td>
                </tr>
                <tr>
                  <td>#002</td>
                  <td>Jane Smith</td>
                  <td>Updated Profile</td>
                  <td>2025-10-30</td>
                  <td><span className="badge info">Pending</span></td>
                </tr>
                <tr>
                  <td>#003</td>
                  <td>Bob Johnson</td>
                  <td>Uploaded File</td>
                  <td>2025-10-29</td>
                  <td><span className="badge success">Active</span></td>
                </tr>
                <tr>
                  <td>#004</td>
                  <td>Alice Williams</td>
                  <td>Deleted Item</td>
                  <td>2025-10-28</td>
                  <td><span className="badge warning">Review</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 表单示例 */}
          <div className="form-section">
            <h3>Quick Form</h3>
            <form className="sample-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" placeholder="Enter your name" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="Enter your email" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select id="category">
                  <option>Select a category</option>
                  <option>Design</option>
                  <option>Development</option>
                  <option>Marketing</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={4} placeholder="Type your message here..."></textarea>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

