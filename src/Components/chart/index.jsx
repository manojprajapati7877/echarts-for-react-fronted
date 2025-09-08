import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReactECharts from 'echarts-for-react';
import { HOST, routes } from '../../constant';
import { toast } from 'react-toastify';
import PieChart from '../piChart';

const Chart = ({ selectedYear }) => {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!selectedYear) return;

        const fetchStats = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`${HOST}${routes.monthly_stats}${selectedYear}`);
                if (response.data?.success && response.data?.data?.stats) {
                    setStats(response.data.data.stats);
                    toast.success(`Stats loaded for ${selectedYear}`);
                } else {
                    setStats([]);
                    toast.info(`No data available for ${selectedYear}`);
                }
            } catch (err) {
                const errorMessage =
                    err.response?.data?.message ||
                    err.message ||
                    'Failed to fetch stats. Please try again.';
                toast.error(errorMessage);
                setStats([]);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [selectedYear]);
    const months = stats.map(s => s.month_name);
    const userCounts = stats.map(s => Number(s.user_count));

    const option = {
        title: {
            text: `User Registration Stats - ${selectedYear}`,
            left: 'center',
        },
        tooltip: {},
        xAxis: {
            type: 'category',
            data: months,
            axisLabel: { rotate: 45 },
        },
        yAxis: {
            type: 'value',
        },
        label: {
            show: true,
            position: 'top',
            color: '#000',
            fontSize: 12
        },
        series: [
            {
                type: 'bar',
                data: userCounts.map((count, idx) => ({
                    value: count,
                    itemStyle: {
                        color: idx === stats.length - 1 ? '#FF5722' : '#4CAF50',
                    },
                })),
            },
        ],
    };

    if (loading) {
        return <p style={{ textAlign: 'center' }}>Loading chart...</p>;
    }

    if (!loading && !stats.length) {
        return <p style={{ textAlign: 'center' }}>No data available for {selectedYear}</p>;
    }

    return (
        <div style={{ marginTop: '20px' }}>
            <ReactECharts
                option={option}
                style={{ width: '100%', height: '450px' }}
                opts={{ renderer: 'canvas' }}
            />
            <PieChart stats={stats} selectedYear={selectedYear} />
        </div>
    );
};

export default Chart;
