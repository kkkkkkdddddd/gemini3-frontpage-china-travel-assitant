import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

export const KnowledgeGraph: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const myChart = echarts.init(chartRef.current);

    const categories = [
      { name: 'City', itemStyle: { color: '#91cc75' } },
      { name: 'History', itemStyle: { color: '#fac858' } },
      { name: 'Culture', itemStyle: { color: '#ee6666' } },
      { name: 'Landmark', itemStyle: { color: '#73c0de' } },
      { name: 'Cuisine', itemStyle: { color: '#fc8452' } },
      { name: 'Nature', itemStyle: { color: '#9a60b4' } },
    ];

    // Base Nodes (Manually defined key nodes) - Sizes reduced
    const nodes = [
      { id: '0', name: 'China', symbolSize: 35, category: 1 },
      { id: '1', name: 'Beijing', symbolSize: 25, category: 0 },
      { id: '2', name: "Xi'an", symbolSize: 25, category: 0 },
      { id: '3', name: 'Shanghai', symbolSize: 25, category: 0 },
      { id: '4', name: 'Forbidden City', symbolSize: 15, category: 3 },
      { id: '5', name: 'Great Wall', symbolSize: 18, category: 3 },
      { id: '6', name: 'Terracotta Warriors', symbolSize: 15, category: 3 },
      { id: '7', name: 'Ming Dynasty', symbolSize: 15, category: 1 },
      { id: '8', name: 'Qin Dynasty', symbolSize: 15, category: 1 },
      { id: '9', name: 'Tea Culture', symbolSize: 15, category: 2 },
      { id: '10', name: 'Silk Road', symbolSize: 18, category: 1 },
      { id: '11', name: 'Peking Opera', symbolSize: 15, category: 2 },
      { id: '12', name: 'Confucianism', symbolSize: 15, category: 2 },
      { id: '13', name: 'The Bund', symbolSize: 15, category: 3 },
      { id: '14', name: 'Summer Palace', symbolSize: 15, category: 3 },
      { id: '15', name: 'Chengdu', symbolSize: 25, category: 0 },
      { id: '16', name: 'Hangzhou', symbolSize: 25, category: 0 },
      { id: '17', name: 'Guangzhou', symbolSize: 25, category: 0 },
      { id: '18', name: 'Sichuan Food', symbolSize: 15, category: 4 },
      { id: '19', name: 'West Lake', symbolSize: 15, category: 5 },
      { id: '20', name: 'Dim Sum', symbolSize: 15, category: 4 },
      { id: '21', name: 'Canton Tower', symbolSize: 15, category: 3 },
    ];

    const links = [
      { source: '0', target: '1' }, { source: '0', target: '2' }, { source: '0', target: '3' },
      { source: '0', target: '15' }, { source: '0', target: '16' }, { source: '0', target: '17' },
      { source: '1', target: '4' }, { source: '1', target: '5' }, { source: '1', target: '7' },
      { source: '1', target: '11' }, { source: '1', target: '14' },
      { source: '2', target: '6' }, { source: '2', target: '8' }, { source: '2', target: '10' },
      { source: '3', target: '13' },
      { source: '4', target: '7' }, 
      { source: '5', target: '7' }, 
      { source: '6', target: '8' }, 
      { source: '0', target: '9' }, { source: '0', target: '12' },
      { source: '10', target: '2' },
      { source: '15', target: '18' },
      { source: '16', target: '19' },
      { source: '17', target: '20' },
      { source: '17', target: '21' },
    ];

    // Procedurally generate ~80 more nodes to reach ~100
    const prefixes = ["Old", "New", "Red", "Golden", "Jade", "East", "West", "Grand", "Imperial", "Royal", "Ancient", "Modern", "Little", "High", "Cloud", "Dragon"];
    const suffixes = ["Pagoda", "Lake", "Bridge", "Palace", "Street", "Garden", "Temple", "Tower", "Mountain", "River", "Gate", "Pavilion", "Park", "Alley"];
    const culturalTerms = ["Pottery", "Scroll", "Painting", "Dance", "Song", "Poem", "Festival", "Legend", "Myth", "Ritual", "Calligraphy", "Embroidery"];

    const targetCount = 100;
    let currentIndex = nodes.length;

    while (currentIndex < targetCount) {
      // Pick a random existing node to connect to
      const sourceIndex = Math.floor(Math.random() * currentIndex);
      const sourceNode = nodes[sourceIndex];
      
      let name = "";
      let category = 3; 
      
      const rand = Math.random();
      if (rand < 0.3) {
          // Cultural
          name = `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${culturalTerms[Math.floor(Math.random() * culturalTerms.length)]}`;
          category = 2;
      } else if (rand < 0.5 && sourceNode.category === 0) {
          // If parent is City, maybe Food
          name = "Local Delicacy";
          category = 4;
      } else {
          // Landmark/Nature
           name = `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`;
           category = [3, 5][Math.floor(Math.random() * 2)];
      }

      nodes.push({
        id: String(currentIndex),
        name: name,
        symbolSize: Math.random() * 6 + 6, // Small size: 6 to 12
        category: category
      });

      links.push({
        source: sourceNode.id,
        target: String(currentIndex)
      });

      currentIndex++;
    }

    const option: echarts.EChartsOption = {
      backgroundColor: '#2b2b2b', 
      title: {
        text: 'Cultural Knowledge Graph',
        subtext: 'Relationships between Cities, History & Culture (~100 Nodes)',
        top: '20px',
        left: 'center',
        textStyle: {
          color: '#fff'
        }
      },
      tooltip: {},
      legend: {
        bottom: '20px',
        textStyle: {
          color: '#fff'
        },
        data: categories.map(c => c.name)
      },
      animationDuration: 1500,
      animationEasingUpdate: 'quinticInOut',
      series: [
        {
          name: 'China Travel',
          type: 'graph',
          layout: 'force',
          data: nodes.map(n => ({
            ...n,
            draggable: true,
            label: { 
              show: n.symbolSize > 12, // Only show labels for larger nodes
              color: '#fff',
              fontSize: 10
            }
          })),
          links: links,
          categories: categories,
          roam: true,
          label: {
            position: 'right',
            formatter: '{b}'
          },
          lineStyle: {
            color: '#ffffff', 
            curveness: 0,     
            width: 0.5,
            opacity: 0.4
          },
          force: {
            repulsion: 120,
            edgeLength: [20, 80],
            gravity: 0.08
          },
          emphasis: {
            focus: 'adjacency',
            lineStyle: {
              width: 3,
              opacity: 1
            },
            label: {
              show: true
            }
          }
        }
      ]
    };

    myChart.setOption(option);

    const handleResize = () => myChart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      myChart.dispose();
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-[#2b2b2b] p-4">
        <div className="w-full h-[calc(100vh-8rem)] rounded-xl overflow-hidden shadow-2xl border border-slate-700" ref={chartRef} />
        <p className="text-slate-500 text-sm mt-2">Drag nodes to rearrange the graph • Scroll to zoom</p>
    </div>
  );
};