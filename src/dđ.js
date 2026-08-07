import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  ReferenceArea,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
  Area,
} from "recharts";

// ============================================================================
// DECISION SUMMARY COMPONENT
// ============================================================================

export const DecisionSummary = ({ results, criteria }) => {
  const styles = {
    container: {
      padding: "20px",
    },
    title: {
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "20px",
      color: "#2c3e50",
    },
    overallDecision: (pass) => ({
      padding: "30px",
      backgroundColor: pass ? "#27ae60" : "#e74c3c",
      color: "white",
      borderRadius: "8px",
      textAlign: "center",
      fontSize: "28px",
      fontWeight: "bold",
      marginBottom: "30px",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    }),
    criteriaGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "15px",
      marginTop: "20px",
    },
    criterionCard: (status) => ({
      padding: "20px",
      backgroundColor:
        status === "PASS"
          ? "#d4edda"
          : status === "FAIL"
          ? "#f8d7da"
          : "#fff3cd",
      border: `2px solid ${
        status === "PASS"
          ? "#28a745"
          : status === "FAIL"
          ? "#dc3545"
          : "#ffc107"
      }`,
      borderRadius: "8px",
    }),
    criterionTitle: {
      fontWeight: "bold",
      fontSize: "16px",
      marginBottom: "10px",
    },
    criterionValue: {
      fontSize: "14px",
      color: "#555",
    },
    statsTable: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "20px",
      fontSize: "14px",
    },
    tableHeader: {
      backgroundColor: "#34495e",
      color: "white",
      padding: "12px",
      textAlign: "left",
      fontWeight: "bold",
    },
    tableCell: {
      padding: "10px",
      borderBottom: "1px solid #ddd",
    },
    tableRow: {
      backgroundColor: "#f9f9f9",
    },
  };

  const formatNumber = (num, decimals = 2) => {
    return typeof num === "number" ? num.toFixed(decimals) : "N/A";
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Analysis Summary & Decision</h2>

      {/* Overall Decision */}
      <div style={styles.overallDecision(results.decision.overallPass)}>
        {results.decision.recommendation}
      </div>

      {/* Criteria Cards */}
      <div style={styles.criteriaGrid}>
        <div
          style={styles.criterionCard(
            results.decision.homogeneityPass ? "PASS" : "FAIL"
          )}
        >
          <div style={styles.criterionTitle}>
            ✓ Homogeneity (M - 2SD {">"} {criteria.homogeneityThreshold})
          </div>
          <div style={styles.criterionValue}>
            Result: {formatNumber(results.homogeneity.criterion)}{" "}
            {results.decision.homogeneityPass ? "✓" : "✗"}
          </div>
          <div style={styles.criterionValue}>
            Mean: {formatNumber(results.homogeneity.mean)} ±{" "}
            {formatNumber(results.homogeneity.sd)} SD
          </div>
        </div>

        <div
          style={styles.criterionCard(
            results.homogeneity.tTest.pValue > criteria.pValueThreshold
              ? "PASS"
              : "FAIL"
          )}
        >
          <div style={styles.criterionTitle}>
            ✓ Inter-reader Agreement (p {">"} {criteria.pValueThreshold})
          </div>
          <div style={styles.criterionValue}>
            p-value: {formatNumber(results.homogeneity.tTest.pValue, 3)}{" "}
            {results.homogeneity.tTest.pValue > criteria.pValueThreshold
              ? "✓"
              : "✗"}
          </div>
          <div style={styles.criterionValue}>
            ICC: {formatNumber(results.homogeneity.icc.icc, 3)} (
            {results.homogeneity.icc.interpretation})
          </div>
        </div>

        <div
          style={styles.criterionCard(
            results.decision.stabilityPass ? "PASS" : "FAIL"
          )}
        >
          <div style={styles.criterionTitle}>
            ✓ Stability (All timepoints p {">"} {criteria.pValueThreshold})
          </div>
          <div style={styles.criterionValue}>
            Status:{" "}
            {results.decision.stabilityPass
              ? "All Stable ✓"
              : "Unstable Detected ✗"}
          </div>
          <div style={styles.criterionValue}>
            Timepoints tested:{" "}
            {Object.keys(results.stability.timepoints).length}
          </div>
        </div>

        <div style={styles.criterionCard("PASS")}>
          <div style={styles.criterionTitle}>⚠ Uncertainty Estimate</div>
          <div style={styles.criterionValue}>
            Combined: ±
            {formatNumber(results.uncertainty.budget.combinedUncertainty)}
          </div>
          <div style={styles.criterionValue}>
            Expanded (k=2): ±
            {formatNumber(results.uncertainty.budget.expandedUncertainty)}
          </div>
        </div>
      </div>

      {/* Detailed Statistics Table */}
      <table style={styles.statsTable}>
        <thead>
          <tr>
            <th style={styles.tableHeader}>Statistic</th>
            <th style={styles.tableHeader}>Value</th>
            <th style={styles.tableHeader}>Interpretation</th>
          </tr>
        </thead>
        <tbody>
          <tr style={styles.tableRow}>
            <td style={styles.tableCell}>Mean (Classical)</td>
            <td style={styles.tableCell}>
              {formatNumber(results.homogeneity.mean)}
            </td>
            <td style={styles.tableCell}>Average of all readings</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>Robust Mean (Median)</td>
            <td style={styles.tableCell}>
              {formatNumber(results.homogeneity.robustMean)}
            </td>
            <td style={styles.tableCell}>Resistant to outliers</td>
          </tr>
          <tr style={styles.tableRow}>
            <td style={styles.tableCell}>CV%</td>
            <td style={styles.tableCell}>
              {formatNumber(results.homogeneity.cv)}%
            </td>
            <td style={styles.tableCell}>Relative variability</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>CCC (Concordance)</td>
            <td style={styles.tableCell}>
              {formatNumber(results.homogeneity.ccc.ccc, 3)}
            </td>
            <td style={styles.tableCell}>
              {results.homogeneity.ccc.interpretation} agreement
            </td>
          </tr>
          <tr style={styles.tableRow}>
            <td style={styles.tableCell}>Bland-Altman Bias</td>
            <td style={styles.tableCell}>
              {formatNumber(results.homogeneity.blandAltman.bias)}
            </td>
            <td style={styles.tableCell}>
              Systematic difference between readers
            </td>
          </tr>
          <tr>
            <td style={styles.tableCell}>Outliers Detected (Grubbs)</td>
            <td style={styles.tableCell}>
              {results.homogeneity.outliers.grubbs.isOutlier ? "Yes" : "No"}
            </td>
            <td style={styles.tableCell}>
              {results.homogeneity.outliers.grubbs.isOutlier
                ? `Value: ${formatNumber(
                    results.homogeneity.outliers.grubbs.outlierValue
                  )}`
                : "No significant outliers"}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

// ============================================================================
// HOMOGENEITY CHARTS
// ============================================================================

export const HomogeneityCharts = ({ data, results }) => {
  const styles = {
    container: {
      padding: "20px",
    },
    title: {
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "20px",
      color: "#2c3e50",
    },
    chartGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
      gap: "20px",
    },
    chartCard: {
      backgroundColor: "#f9f9f9",
      padding: "20px",
      borderRadius: "8px",
      border: "1px solid #ddd",
    },
    chartTitle: {
      fontSize: "16px",
      fontWeight: "bold",
      marginBottom: "15px",
      color: "#34495e",
    },
  };

  // Prepare data for charts
  const allReadings = [...data.reader1, ...data.reader2];
  const sampleIndices = [...Array(data.reader1.length).keys()].map(
    (i) => i + 1
  );

  // Dot plot data
  const dotPlotData = sampleIndices.flatMap((i) => [
    { sample: i, value: data.reader1[i - 1], reader: "Reader 1" },
    { sample: i, value: data.reader2[i - 1], reader: "Reader 2" },
  ]);

  // Bland-Altman data
  const blandAltmanData = sampleIndices.map((i) => ({
    average: (data.reader1[i - 1] + data.reader2[i - 1]) / 2,
    difference: data.reader1[i - 1] - data.reader2[i - 1],
  }));

  // Histogram data
  const histogramBins = 10;
  const min = Math.min(...allReadings);
  const max = Math.max(...allReadings);
  const binWidth = (max - min) / histogramBins;
  const histogram = Array(histogramBins)
    .fill(0)
    .map((_, i) => {
      const binMin = min + i * binWidth;
      const binMax = binMin + binWidth;
      const count = allReadings.filter((v) => v >= binMin && v < binMax).length;
      return {
        bin: `${Math.round(binMin)}-${Math.round(binMax)}`,
        count: count,
        midpoint: binMin + binWidth / 2,
      };
    });

  // Agreement plot data
  const agreementData = sampleIndices.map((i) => ({
    reader1: data.reader1[i - 1],
    reader2: data.reader2[i - 1],
  }));

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Homogeneity Analysis Charts</h2>

      <div style={styles.chartGrid}>
        {/* Chart 1: Dot Plot with Control Limits */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>
            Individual Readings with Control Limits
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="sample"
                name="Sample"
                domain={[0, data.reader1.length + 1]}
                label={{
                  value: "Sample Number",
                  position: "insideBottom",
                  offset: -10,
                }}
              />
              <YAxis
                label={{ value: "Count", angle: -90, position: "insideLeft" }}
              />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Legend />
              <ReferenceLine
                y={results.mean}
                stroke="green"
                strokeWidth={2}
                label={{
                  value: `Mean: ${results.mean.toFixed(1)}`,
                  position: "right",
                }}
              />
              <ReferenceArea
                y1={results.mean - 2 * results.sd}
                y2={results.mean + 2 * results.sd}
                fill="green"
                fillOpacity={0.1}
                label={{ value: "±2SD", position: "insideTopRight" }}
              />
              <ReferenceLine
                y={results.mean - 2 * results.sd}
                stroke="orange"
                strokeDasharray="5 5"
                label={{
                  value: `M-2SD: ${results.criterion.toFixed(1)}`,
                  position: "right",
                }}
              />
              <ReferenceLine
                y={0}
                stroke="red"
                strokeDasharray="3 3"
                label={{ value: "Rejection Limit", position: "right" }}
              />
              <Scatter
                name="Reader 1"
                data={dotPlotData.filter((d) => d.reader === "Reader 1")}
                fill="#3498db"
              />
              <Scatter
                name="Reader 2"
                data={dotPlotData.filter((d) => d.reader === "Reader 2")}
                fill="#e74c3c"
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 2: Bland-Altman Plot */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>Bland-Altman Agreement Plot</div>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="average"
                name="Average"
                label={{
                  value: "Average of Two Readers",
                  position: "insideBottom",
                  offset: -10,
                }}
              />
              <YAxis
                label={{
                  value: "Difference (R1 - R2)",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <ReferenceLine
                y={results.blandAltman.bias}
                stroke="blue"
                strokeWidth={2}
                label={{
                  value: `Bias: ${results.blandAltman.bias.toFixed(1)}`,
                  position: "right",
                }}
              />
              <ReferenceLine
                y={results.blandAltman.upperLimit}
                stroke="red"
                strokeDasharray="5 5"
                label={{
                  value: `+1.96SD: ${results.blandAltman.upperLimit.toFixed(
                    1
                  )}`,
                  position: "right",
                }}
              />
              <ReferenceLine
                y={results.blandAltman.lowerLimit}
                stroke="red"
                strokeDasharray="5 5"
                label={{
                  value: `-1.96SD: ${results.blandAltman.lowerLimit.toFixed(
                    1
                  )}`,
                  position: "right",
                }}
              />
              <Scatter
                name="Differences"
                data={blandAltmanData}
                fill="#9b59b6"
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 3: Distribution Histogram */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>Distribution of All Readings</div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={histogram}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="bin"
                label={{
                  value: "Count Range",
                  position: "insideBottom",
                  offset: -10,
                }}
              />
              <YAxis
                label={{
                  value: "Frequency",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip />
              <Bar dataKey="count" fill="#1abc9c" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 4: Reader Agreement Scatter */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>
            Inter-reader Agreement (ICC: {results.icc.icc.toFixed(3)})
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="reader1"
                name="Reader 1"
                label={{
                  value: "Reader 1",
                  position: "insideBottom",
                  offset: -10,
                }}
              />
              <YAxis
                type="number"
                dataKey="reader2"
                name="Reader 2"
                label={{
                  value: "Reader 2",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <ReferenceLine
                segment={[
                  {
                    x: Math.min(...data.reader1),
                    y: Math.min(...data.reader1),
                  },
                  {
                    x: Math.max(...data.reader1),
                    y: Math.max(...data.reader1),
                  },
                ]}
                stroke="green"
                strokeDasharray="5 5"
                label={{ value: "Perfect Agreement", position: "top" }}
              />
              <Scatter name="Samples" data={agreementData} fill="#e67e22" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STABILITY CHARTS
// ============================================================================

export const StabilityCharts = ({ data, results, baseline }) => {
  const styles = {
    container: {
      padding: "20px",
    },
    title: {
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "20px",
      color: "#2c3e50",
    },
    chartGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
      gap: "20px",
    },
    chartCard: {
      backgroundColor: "#f9f9f9",
      padding: "20px",
      borderRadius: "8px",
      border: "1px solid #ddd",
    },
    chartTitle: {
      fontSize: "16px",
      fontWeight: "bold",
      marginBottom: "15px",
      color: "#34495e",
    },
  };

  // Prepare time series data
  const timeSeriesData = [
    {
      timepoint: "Baseline",
      mean: baseline,
      sd: 0,
      lower: baseline,
      upper: baseline,
      pValue: 1.0,
    },
    ...data.timepoints.map((tp) => {
      const result = results.timepoints[tp];
      return {
        timepoint: tp,
        mean: result?.mean || 0,
        sd: result?.sd || 0,
        lower: (result?.mean || 0) - (result?.sd || 0),
        upper: (result?.mean || 0) + (result?.sd || 0),
        pValue: result?.pValue || 1.0,
        stable: result?.stable,
      };
    }),
  ];

  // P-value heatmap data
  const pValueData = data.timepoints.map((tp, idx) => ({
    timepoint: tp,
    index: idx + 1,
    pValue: results.timepoints[tp]?.pValue || 1.0,
    status: results.timepoints[tp]?.stable ? "Stable" : "Unstable",
  }));

  // Prepare individual sample data for box plot simulation
  const boxPlotData = data.timepoints
    .map((tp) => {
      const tpData = data.data[tp];
      if (!tpData || !Array.isArray(tpData)) return null;

      const flatData = tpData.flat();
      const sorted = [...flatData].sort((a, b) => a - b);
      const min = Math.min(...flatData);
      const max = Math.max(...flatData);
      const q1 = sorted[Math.floor(sorted.length * 0.25)];
      const median = sorted[Math.floor(sorted.length * 0.5)];
      const q3 = sorted[Math.floor(sorted.length * 0.75)];

      return {
        timepoint: tp,
        min,
        q1,
        median,
        q3,
        max,
        mean: results.timepoints[tp]?.mean || 0,
      };
    })
    .filter((d) => d !== null);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Stability Analysis Charts</h2>

      <div style={styles.chartGrid}>
        {/* Chart 1: Time Series with Confidence Intervals */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>Stability Over Time (Mean ± SD)</div>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart
              data={timeSeriesData}
              margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="timepoint"
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                label={{ value: "Count", angle: -90, position: "insideLeft" }}
              />
              <Tooltip />
              <Legend />
              <ReferenceLine
                y={baseline}
                stroke="green"
                strokeWidth={2}
                strokeDasharray="5 5"
                label={{
                  value: `Baseline: ${baseline.toFixed(1)}`,
                  position: "right",
                }}
              />
              <ReferenceArea
                y1={baseline * 0.9}
                y2={baseline * 1.1}
                fill="green"
                fillOpacity={0.1}
                label={{ value: "±10%", position: "insideTopRight" }}
              />
              <Area
                type="monotone"
                dataKey="upper"
                fill="#3498db"
                fillOpacity={0.2}
                stroke="none"
              />
              <Area
                type="monotone"
                dataKey="lower"
                fill="#3498db"
                fillOpacity={0.2}
                stroke="none"
              />
              <Line
                type="monotone"
                dataKey="mean"
                stroke="#2c3e50"
                strokeWidth={3}
                dot={{ r: 6, fill: "#2c3e50" }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 2: P-value Bar Chart */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>
            Statistical Significance (P-values)
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={pValueData}
              margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="timepoint"
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                label={{ value: "P-value", angle: -90, position: "insideLeft" }}
                domain={[0, 1]}
              />
              <Tooltip />
              <ReferenceLine
                y={0.05}
                stroke="red"
                strokeWidth={2}
                strokeDasharray="5 5"
                label={{ value: "α = 0.05", position: "right" }}
              />
              <Bar dataKey="pValue">
                {pValueData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.pValue > 0.05 ? "#27ae60" : "#e74c3c"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 3: Percent Change from Baseline */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>Percent Change from Baseline</div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={data.timepoints.map((tp) => ({
                timepoint: tp,
                percentChange: results.timepoints[tp]?.percentChange || 0,
                stable: results.timepoints[tp]?.stable,
              }))}
              margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="timepoint"
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                label={{
                  value: "% Change",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip />
              <ReferenceLine y={0} stroke="black" strokeWidth={2} />
              <ReferenceArea y1={-10} y2={10} fill="green" fillOpacity={0.1} />
              <Bar dataKey="percentChange">
                {data.timepoints.map((tp, index) => {
                  const stable = results.timepoints[tp]?.stable;
                  return (
                    <Cell
                      key={`cell-${index}`}
                      fill={stable ? "#3498db" : "#e74c3c"}
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 4: Trend Analysis */}
        {results.trend && (
          <div style={styles.chartCard}>
            <div style={styles.chartTitle}>
              Trend Analysis (Slope:{" "}
              {results.trend.linearRegression.slope.toFixed(2)}, p=
              {results.trend.linearRegression.pValue.toFixed(3)})
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart
                data={timeSeriesData.slice(1)}
                margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="timepoint"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  label={{
                    value: "Mean Count",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <Tooltip />
                <Legend />
                <Scatter name="Observed" dataKey="mean" fill="#3498db" />
                <Line
                  name="Regression Line"
                  type="monotone"
                  dataKey={(entry, index) => {
                    return (
                      results.trend.linearRegression.intercept +
                      results.trend.linearRegression.slope * (index + 1)
                    );
                  }}
                  stroke="#e74c3c"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// UNCERTAINTY CHARTS
// ============================================================================

export const UncertaintyCharts = ({ results }) => {
  const styles = {
    container: {
      padding: "20px",
    },
    title: {
      fontSize: "24px",
      fontWeight: "bold",
      marginBottom: "20px",
      color: "#2c3e50",
    },
    chartGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
      gap: "20px",
    },
    chartCard: {
      backgroundColor: "#f9f9f9",
      padding: "20px",
      borderRadius: "8px",
      border: "1px solid #ddd",
    },
    chartTitle: {
      fontSize: "16px",
      fontWeight: "bold",
      marginBottom: "15px",
      color: "#34495e",
    },
  };

  // Uncertainty budget data
  const budgetData = results.budget.contributions.map((c) => ({
    component: c.name,
    value: c.value,
    contribution: c.contribution,
  }));

  // Monte Carlo distribution data (histogram)
  const mcDistribution = results.monteCarlo.distribution;
  const histogramBins = 50;
  const mcMin = Math.min(...mcDistribution);
  const mcMax = Math.max(...mcDistribution);
  const binWidth = (mcMax - mcMin) / histogramBins;

  const mcHistogram = Array(histogramBins)
    .fill(0)
    .map((_, i) => {
      const binMin = mcMin + i * binWidth;
      const binMax = binMin + binWidth;
      const count = mcDistribution.filter(
        (v) => v >= binMin && v < binMax
      ).length;
      return {
        bin: binMin + binWidth / 2,
        count: count,
        frequency: count / mcDistribution.length,
      };
    });

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Uncertainty Analysis</h2>

      <div style={styles.chartGrid}>
        {/* Chart 1: Uncertainty Budget */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>
            Uncertainty Budget (Combined: ±
            {results.budget.combinedUncertainty.toFixed(2)})
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={budgetData}
              margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="component"
                angle={-45}
                textAnchor="end"
                height={100}
              />
              <YAxis
                label={{
                  value: "Uncertainty Value",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="value"
                fill="#9b59b6"
                name="Uncertainty Component"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 2: Contribution Percentages */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>
            Relative Contribution to Total Uncertainty
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={budgetData}
              layout="vertical"
              margin={{ top: 20, right: 30, left: 150, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                label={{
                  value: "Contribution (%)",
                  position: "insideBottom",
                  offset: -10,
                }}
              />
              <YAxis type="category" dataKey="component" />
              <Tooltip />
              <Bar dataKey="contribution" fill="#1abc9c">
                {budgetData.map((entry, index) => {
                  const colors = ["#e74c3c", "#3498db", "#f39c12"];
                  return (
                    <Cell
                      key={`cell-${index}`}
                      fill={colors[index % colors.length]}
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 3: Monte Carlo Distribution */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>
            Monte Carlo Simulation Distribution (n=10,000)
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart
              data={mcHistogram}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="bin"
                label={{
                  value: "Value",
                  position: "insideBottom",
                  offset: -10,
                }}
                tickFormatter={(value) => value.toFixed(0)}
              />
              <YAxis
                label={{
                  value: "Frequency",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip />
              <ReferenceLine
                x={results.monteCarlo.mean}
                stroke="green"
                strokeWidth={2}
                label={{
                  value: `Mean: ${results.monteCarlo.mean.toFixed(1)}`,
                  position: "top",
                }}
              />
              <ReferenceLine
                x={results.monteCarlo.percentile_2_5}
                stroke="red"
                strokeDasharray="5 5"
                label={{ value: "2.5%", position: "top" }}
              />
              <ReferenceLine
                x={results.monteCarlo.percentile_97_5}
                stroke="red"
                strokeDasharray="5 5"
                label={{ value: "97.5%", position: "top" }}
              />
              <Bar dataKey="frequency" fill="#34495e" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 4: Expanded Uncertainty Visualization */}
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>
            Expanded Uncertainty (k=2, 95% Confidence)
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={[
                {
                  type: "Combined",
                  value: results.budget.combinedUncertainty,
                  label: `±${results.budget.combinedUncertainty.toFixed(2)}`,
                },
                {
                  type: "Expanded (k=2)",
                  value: results.budget.expandedUncertainty,
                  label: `±${results.budget.expandedUncertainty.toFixed(2)}`,
                },
              ]}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis
                label={{
                  value: "Uncertainty",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip />
              <Bar dataKey="value" fill="#16a085">
                <Cell fill="#3498db" />
                <Cell fill="#e74c3c" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Statistics */}
      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          backgroundColor: "#ecf0f1",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ marginTop: 0, color: "#2c3e50" }}>
          Monte Carlo Summary Statistics
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "15px",
          }}
        >
          <div>
            <strong>Mean:</strong> {results.monteCarlo.mean.toFixed(2)}
          </div>
          <div>
            <strong>Median:</strong> {results.monteCarlo.median.toFixed(2)}
          </div>
          <div>
            <strong>SD:</strong> {results.monteCarlo.sd.toFixed(2)}
          </div>
          <div>
            <strong>95% CI:</strong> [
            {results.monteCarlo.percentile_2_5.toFixed(2)},{" "}
            {results.monteCarlo.percentile_97_5.toFixed(2)}]
          </div>
        </div>
      </div>
    </div>
  );
};
