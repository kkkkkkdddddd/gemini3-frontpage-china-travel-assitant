import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { ItineraryItem } from '../types';

interface ItineraryChartProps {
  items: ItineraryItem[];
}

export const ItineraryChart: React.FC<ItineraryChartProps> = ({ items }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!items || items.length === 0 || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 40, right: 40, bottom: 60, left: 60 };
    const width = svgRef.current.clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Scales
    const x = d3.scaleLinear()
      .domain([d3.min(items, d => d.day) || 1, d3.max(items, d => d.day) || 1])
      .range([0, width]);

    const y = d3.scaleLinear()
      .domain([0, d3.max(items, d => d.costEstimate) || 1000])
      .nice()
      .range([height, 0]);

    // Line generator
    const line = d3.line<ItineraryItem>()
      .x(d => x(d.day))
      .y(d => y(d.costEstimate))
      .curve(d3.curveMonotoneX);

    // Add Gridlines
    g.append("g")
      .attr("class", "grid")
      .call(d3.axisLeft(y).tickSize(-width).tickFormat(() => ""))
      .style("stroke-dasharray", "3,3")
      .style("opacity", 0.1);

    // Add Axes
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(items.length).tickFormat(d => `Day ${d}`))
      .attr("class", "text-slate-500");

    g.append("g")
      .call(d3.axisLeft(y))
      .attr("class", "text-slate-500");

    // Add Labels
    svg.append("text")
      .attr("x", width / 2 + margin.left)
      .attr("y", height + margin.top + 40)
      .style("text-anchor", "middle")
      .text("Trip Timeline")
      .attr("class", "text-xs font-medium fill-slate-500");

     svg.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 20)
      .attr("x", -(height / 2) - margin.top)
      .style("text-anchor", "middle")
      .text("Est. Cost (RMB)")
      .attr("class", "text-xs font-medium fill-slate-500");

    // Draw Path
    g.append("path")
      .datum(items)
      .attr("fill", "none")
      .attr("stroke", "#ef4444") // Red-500
      .attr("stroke-width", 3)
      .attr("d", line);

    // Draw Points
    g.selectAll(".dot")
      .data(items)
      .enter()
      .append("circle")
      .attr("class", "dot")
      .attr("cx", d => x(d.day))
      .attr("cy", d => y(d.costEstimate))
      .attr("r", 6)
      .attr("fill", "#fff")
      .attr("stroke", "#ef4444")
      .attr("stroke-width", 2)
      .on("mouseover", function(event, d) {
        d3.select(this).attr("r", 9);
        tooltip
          .style("opacity", 1)
          .html(`
            <div class="font-bold">${d.location}</div>
            <div class="text-xs">${d.activity}</div>
            <div class="text-xs text-green-600">¥${d.costEstimate}</div>
          `)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function() {
        d3.select(this).attr("r", 6);
        tooltip.style("opacity", 0);
      });

    // Tooltip (hidden initially)
    const tooltip = d3.select("body").append("div")
      .attr("class", "absolute bg-white p-2 rounded shadow-lg border border-slate-200 pointer-events-none text-sm z-50")
      .style("opacity", 0)
      .style("transition", "opacity 0.2s");
      
    return () => {
      tooltip.remove();
    };

  }, [items]);

  return (
    <div className="w-full h-[300px] bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  );
};
