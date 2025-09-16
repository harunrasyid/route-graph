import React from "react";
import { Gitgraph, templateExtend, TemplateName } from "@gitgraph/react";

export const BrtRoutes: React.FC = () => {
  // Optional: customize appearance
  const metroTemplate = templateExtend(TemplateName.Metro, {
    colors: ["#3182ce", "#e53e3e", "#38a169"], // R1 blue, R2 red, merge green
    commit: {
      spacing: 40,
      dot: {
        size: 10,
      },
      message: {
        displayAuthor: false,
        displayHash: false,
        display: true,
      },
    },
  });

  return (
    <div style={{ width: "100%", height: "500px" }}>
      <Gitgraph options={{ template: metroTemplate }}>
        {(gitgraph) => {
          // Route 1 (10 stops)
          const route1 = gitgraph.branch("Route 1");
          for (let i = 1; i <= 6; i++) {
            route1.commit(`R1 Stop ${i}`);
          }

          // Route 2 (15 stops, different starting point)
          const route2 = gitgraph.branch("Route 2");
          for (let i = 1; i <= 4; i++) {
            route2.commit(`R2 Stop ${i}`);
          }

          // Merge point: R1 stop 7 = R2 stop 5
          route1.commit("Merge Stop").merge(route2);

          // Continue Route 1 after merge
          for (let i = 8; i <= 10; i++) {
            route1.commit(`R1 Stop ${i}`);
          }

          // Continue Route 2 after merge
          for (let i = 6; i <= 15; i++) {
            route2.commit(`R2 Stop ${i}`);
          }
        }}
      </Gitgraph>
    </div>
  );
};
