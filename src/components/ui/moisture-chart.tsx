"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./"

interface MoistureChartProps {
  data: Array<{
    date: string
    moisture: number
    temperature: number
  }>
}

export function MoistureChart({ data }: MoistureChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Soil Moisture Trends</CardTitle>
        <CardDescription>Real-time soil moisture levels with critical thresholds</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fontSize: 12 }}
              label={{ value: "Moisture %", angle: -90, position: "insideLeft" }}
            />
            <Tooltip
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
              formatter={(value: number, name: string) => [
                `${value}${name === "moisture" ? "%" : "°C"}`,
                name === "moisture" ? "Moisture" : "Temperature",
              ]}
            />
            <ReferenceLine y={20} stroke="#ef4444" strokeDasharray="5 5" label="Critical" />
            <ReferenceLine y={35} stroke="#f59e0b" strokeDasharray="5 5" label="Low" />
            <ReferenceLine y={60} stroke="#10b981" strokeDasharray="5 5" label="Optimal" />
            <Line
              type="monotone"
              dataKey="moisture"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
