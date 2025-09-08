import React from 'react';
import ReactECharts from 'echarts-for-react';

const PieChart = ({ stats, selectedYear }) => {
    if (!stats?.length) {
        return <p style={{ textAlign: 'center' }}>No data available for {selectedYear}</p>;
    }

    const pieOption = {
        title: {
            text: `User Registration Stats (Pie) - ${selectedYear}`,
            left: 'center',
        },
        tooltip: {
            trigger: 'item',
        },
        legend: {
            orient: 'vertical',
            left: 'left',
        },
        // label: {
        //     show: true,
        //     formatter: '{b}: {c}',
        //     fontSize: 12,
        //     color: '#000'
        // },
        series: [
            {
                name: 'Registrations',
                type: 'pie',
                radius: '70%',
                data: stats.map((s, idx) => ({
                    name: s.month_name,
                    value: Number(s.user_count),
                    itemStyle: {
                        color: idx === stats.length - 1 ? '#FF5722' : '#4CAF50',
                    },
                })),
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)',
                    },
                },
            },
        ],
    };

    return (
        <ReactECharts
            option={pieOption}
            style={{ width: '100%', height: '400px', marginTop: '20px' }}
            opts={{ renderer: 'canvas' }}
        />
    );
};

export default PieChart;
