import fs from "fs";
import path from "path";

const uiDir = path.join(process.cwd(), "src", "components", "ui");

if (!fs.existsSync(uiDir)) {
  fs.mkdirSync(uiDir, { recursive: true });
}

const components = {
  card: [
    {
      name: "Card",
      content: `import React from "react";

interface CardProps {
  children?: React.ReactNode;
}

export function Card({ children }: CardProps) {
  return <div className="rounded-lg border p-4">{children}</div>;
}
`,
    },
    {
      name: "CardContent",
      content: `import React from "react";

interface CardContentProps {
  children?: React.ReactNode;
}

export function CardContent({ children }: CardContentProps) {
  return <div className="p-4">{children}</div>;
}
`,
    },
    {
      name: "CardHeader",
      content: `import React from "react";

interface CardHeaderProps {
  children?: React.ReactNode;
}

export function CardHeader({ children }: CardHeaderProps) {
  return <div className="mb-2">{children}</div>;
}
`,
    },
    {
      name: "CardTitle",
      content: `import React from "react";

interface CardTitleProps {
  children?: React.ReactNode;
}

export function CardTitle({ children }: CardTitleProps) {
  return <h3 className="text-lg font-semibold">{children}</h3>;
}
`,
    },
  ],
  button: [
    {
      name: "Button",
      content: `import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function Button(props: ButtonProps) {
  return (
    <button
      {...props}
      className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
    />
  );
}
`,
    },
  ],
  badge: [
    {
      name: "Badge",
      content: `import React from "react";

interface BadgeProps {
  children?: React.ReactNode;
}

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-block px-2 py-1 text-xs font-semibold text-white bg-gray-600 rounded">
      {children}
    </span>
  );
}
`,
    },
  ],
  progress: [
    {
      name: "Progress",
      content: `import React from "react";

interface ProgressProps {
  value: number; // 0 to 100
}

export function Progress({ value }: ProgressProps) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-4">
      <div
        className="bg-green-500 h-4 rounded-full"
        style={{ width: \`\${value}%\` }}
      />
    </div>
  );
}
`,
    },
  ],
};

async function createComponentFolder(folderName, files) {
  const folderPath = path.join(uiDir, folderName);
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  // Write each component file
  files.forEach(({ name, content }) => {
    const filePath = path.join(folderPath, `${name}.tsx`);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, content, "utf-8");
      console.log(`✅ Created ${folderName}/${name}.tsx`);
    }
  });

  // Create index.ts exporting all components in folder
  const indexContent = files
    .map(({ name }) => `export * from "./${name}";`)
    .join("\n");

  const indexPath = path.join(folderPath, "index.ts");
  fs.writeFileSync(indexPath, indexContent, "utf-8");
  console.log(`✅ Created ${folderName}/index.ts`);
}

async function generateAll() {
  for (const [folderName, files] of Object.entries(components)) {
    await createComponentFolder(folderName, files);
  }

  // Create root ui/index.ts exporting all component folders
  const rootExports = Object.keys(components)
    .map((folder) => `export * from "./${folder}";`)
    .join("\n");

  fs.writeFileSync(path.join(uiDir, "index.ts"), rootExports, "utf-8");
  console.log("✅ Created src/components/ui/index.ts");
}

generateAll();
