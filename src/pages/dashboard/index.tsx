import { StatisticCard } from '@ant-design/pro-components';
import { Button, Tag, Space } from 'antd';
import { ProTable } from '@ant-design/pro-components';
import type { ProColumns } from '@ant-design/pro-components';

interface Tenant {
  id: string;
  name: string;
  code: string;
  apps: string[];
  status: 'running' | 'stopped';
}

const columns: ProColumns<Tenant>[] = [
  { title: '租户名称', dataIndex: 'name' },
  { title: '标识码', dataIndex: 'code' },
  {
    title: '开通应用',
    dataIndex: 'apps',
    render: (_, record) => (
      <Space>
        {record.apps.map((app) => (
          <Tag key={app} color="blue">
            {app}
          </Tag>
        ))}
      </Space>
    ),
  },
  {
    title: '状态',
    dataIndex: 'status',
    valueEnum: {
      running: { text: '运行中', status: 'Success' },
      stopped: { text: '已停止', status: 'Error' },
    },
  },
  {
    title: '操作',
    valueType: 'option',
    render: () => [<a key="detail">详情</a>],
  },
];

// Demo data - replace with actual API calls
const mockData: Tenant[] = [
  { id: '1', name: '恒生电子', code: 'hengsheng_hq', apps: ['智能体中台'], status: 'running' },
];

export function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatisticCard
          statistic={{ title: '租户总数', value: 12, suffix: '个', description: '↑ 12.5%' }}
        />
        <StatisticCard
          statistic={{ title: '活跃应用数', value: 86, suffix: '个', description: '运作正常' }}
        />
        <StatisticCard
          statistic={{ title: 'Token 消耗量', value: '1.4', suffix: 'M', description: '较昨日 +4%' }}
        />
        <StatisticCard
          statistic={{ title: '到期预警', value: 3, suffix: '项', description: '需处理' }}
        />
      </div>

      {/* Tenant Table */}
      <ProTable<Tenant>
        columns={columns}
        dataSource={mockData}
        rowKey="id"
        search={false}
        headerTitle="租户资源清单"
        toolBarRender={() => [
          <Button key="add" type="primary">
            + 新建租户
          </Button>,
        ]}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
