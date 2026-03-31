import { useEffect, useRef, useState, useCallback } from 'react';
import { Chart } from 'chart.js/auto';

/**
 * Custom hook for managing Chart.js instances
 * @param {Object} config - Chart configuration
 * @param {Array} dependencies - Dependencies array for re-rendering
 * @returns {Object} Chart instance and control functions
 */
const useChart = (config, dependencies = []) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const [isReady, setIsReady] = useState(false);

  // Destroy existing chart instance
  const destroyChart = useCallback(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
      chartInstance.current = null;
    }
  }, []);

  // Create new chart instance
  const createChart = useCallback(() => {
    if (!chartRef.current) return;

    destroyChart();

    try {
      chartInstance.current = new Chart(chartRef.current, config);
      setIsReady(true);
    } catch (error) {
      console.error('Error creating chart:', error);
      setIsReady(false);
    }
  }, [config, destroyChart]);

  // Update chart data
  const updateData = useCallback((newData) => {
    if (!chartInstance.current) return;

    const { datasets } = newData;
    if (datasets) {
      datasets.forEach((dataset, index) => {
        if (chartInstance.current.data.datasets[index]) {
          chartInstance.current.data.datasets[index].data = dataset.data;
          if (dataset.backgroundColor) {
            chartInstance.current.data.datasets[index].backgroundColor = dataset.backgroundColor;
          }
          if (dataset.borderColor) {
            chartInstance.current.data.datasets[index].borderColor = dataset.borderColor;
          }
        }
      });
      chartInstance.current.update();
    }
  }, []);

  // Update chart options
  const updateOptions = useCallback((newOptions) => {
    if (!chartInstance.current) return;

    chartInstance.current.options = { ...chartInstance.current.options, ...newOptions };
    chartInstance.current.update();
  }, []);

  // Add new dataset
  const addDataset = useCallback((dataset) => {
    if (!chartInstance.current) return;

    chartInstance.current.data.datasets.push(dataset);
    chartInstance.current.update();
  }, []);

  // Remove dataset by index
  const removeDataset = useCallback((index) => {
    if (!chartInstance.current || !chartInstance.current.data.datasets[index]) return;

    chartInstance.current.data.datasets.splice(index, 1);
    chartInstance.current.update();
  }, []);

  // Get chart data
  const getData = useCallback(() => {
    return chartInstance.current ? chartInstance.current.data : null;
  }, []);

  // Get chart options
  const getOptions = useCallback(() => {
    return chartInstance.current ? chartInstance.current.options : null;
  }, []);

  // Export chart as image
  const exportAsImage = useCallback((format = 'png') => {
    if (!chartRef.current) return null;

    const canvas = chartRef.current;
    const link = document.createElement('a');
    link.download = `chart-${Date.now()}.${format}`;
    link.href = canvas.toDataURL(`image/${format}`);
    link.click();
    
    return link.href;
  }, []);

  // Reset chart to initial config
  const resetChart = useCallback(() => {
    destroyChart();
    createChart();
  }, [destroyChart, createChart]);

  // Create chart on mount and when dependencies change
  useEffect(() => {
    createChart();

    return () => {
      destroyChart();
    };
  }, [createChart, destroyChart, ...dependencies]);

  return {
    chartRef,
    chartInstance: chartInstance.current,
    isReady,
    updateData,
    updateOptions,
    addDataset,
    removeDataset,
    getData,
    getOptions,
    exportAsImage,
    resetChart,
    destroyChart
  };
};

/**
 * Additional utility hook for line charts
 */
export const useLineChart = (labels, initialData, options = {}) => {
  const defaultConfig = {
    type: 'line',
    data: {
      labels,
      datasets: initialData.map(dataset => ({
        label: dataset.label,
        data: dataset.data,
        borderColor: dataset.borderColor || '#2c7840',
        backgroundColor: dataset.backgroundColor || 'rgba(44,120,64,0.05)',
        tension: dataset.tension || 0.3,
        fill: dataset.fill !== undefined ? dataset.fill : true,
        pointBackgroundColor: dataset.pointBackgroundColor || '#f5bc42',
        ...dataset
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: options.legendPosition || 'top',
        },
        tooltip: {
          mode: 'index',
          intersect: false,
        }
      },
      scales: {
        y: {
          beginAtZero: options.beginAtZero !== false,
          grid: {
            color: 'rgba(0,0,0,0.05)'
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      },
      ...options
    }
  };

  return useChart(defaultConfig, [labels, initialData]);
};

/**
 * Utility hook for bar charts
 */
export const useBarChart = (labels, initialData, options = {}) => {
  const defaultConfig = {
    type: 'bar',
    data: {
      labels,
      datasets: initialData.map(dataset => ({
        label: dataset.label,
        data: dataset.data,
        backgroundColor: dataset.backgroundColor || '#2c7840',
        borderColor: dataset.borderColor || '#1f5628',
        borderWidth: dataset.borderWidth || 1,
        ...dataset
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: options.legendPosition || 'top',
        },
        tooltip: {
          mode: 'index',
          intersect: false,
        }
      },
      scales: {
        y: {
          beginAtZero: options.beginAtZero !== false,
          grid: {
            color: 'rgba(0,0,0,0.05)'
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      },
      ...options
    }
  };

  return useChart(defaultConfig, [labels, initialData]);
};

/**
 * Utility hook for pie/doughnut charts
 */
export const usePieChart = (data, type = 'pie', options = {}) => {
  const defaultConfig = {
    type: type, // 'pie' or 'doughnut'
    data: {
      labels: data.map(item => item.label),
      datasets: [{
        data: data.map(item => item.value),
        backgroundColor: data.map(item => item.color || `hsl(${Math.random() * 360}, 70%, 50%)`),
        borderWidth: options.borderWidth || 2,
        borderColor: options.borderColor || '#ffffff',
        ...options.datasetOptions
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: options.legendPosition || 'top',
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const label = context.label || '';
              const value = context.raw || 0;
              const total = context.dataset.data.reduce((acc, val) => acc + val, 0);
              const percentage = ((value / total) * 100).toFixed(1);
              return `${label}: ${value} (${percentage}%)`;
            }
          }
        }
      },
      ...options
    }
  };

  return useChart(defaultConfig, [data]);
};

/**
 * Utility hook for real-time updating charts
 */
export const useRealTimeChart = (initialConfig, updateInterval = 5000) => {
  const [liveData, setLiveData] = useState([]);
  const chart = useChart(initialConfig);

  const addDataPoint = useCallback((newDataPoint) => {
    setLiveData(prev => [...prev, newDataPoint]);
    
    if (chart.chartInstance) {
      const dataset = chart.chartInstance.data.datasets[0];
      dataset.data.push(newDataPoint.value);
      
      // Optional: Limit data points to prevent memory issues
      if (dataset.data.length > 50) {
        dataset.data.shift();
        chart.chartInstance.data.labels.shift();
      }
      
      chart.chartInstance.update();
    }
  }, [chart]);

  useEffect(() => {
    const interval = setInterval(() => {
      // This would typically fetch real data from an API
      const newPoint = {
        timestamp: new Date(),
        value: Math.floor(Math.random() * 100)
      };
      addDataPoint(newPoint);
    }, updateInterval);

    return () => clearInterval(interval);
  }, [addDataPoint, updateInterval]);

  return {
    ...chart,
    liveData,
    addDataPoint
  };
};

export default useChart;