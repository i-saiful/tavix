"use client";

import { TreeView } from "tavix";

const treeData = {
  id: "tree",
  label: "Project",
  icon: "folder",
  children: [
    {
      id: "src",
      label: "src",
      icon: "folder",
      children: [
        {
          id: "components",
          label: "components",
          icon: "folder",
        },
      ],
    },
    {
      id: "public",
      label: "public",
      icon: "folder",
    },
    {
      id: "package",
      label: "package.json",
      icon: "file",
    },
  ],
};

export default function TreeViewComponent() {
  return (
    <section className="flex gap-4 justify-between">
      <div>
        <p className="text-md font-semibold border-b-dashed">Basic Curved Tree View</p>
        <TreeView
          items={treeData}
          curved
          onSelect={(item) => {
            console.log(item);
          }}
        />
      </div>

      <div>
        <p className="text-md font-semibold border-b-dashed">Curved TreeView with Icons</p>
        <TreeView
          items={treeData}
          curved
          showIcons
          onSelect={(item) => {
            console.log(item);
          }}
        />
      </div>

      <div>
        <p className="text-md font-semibold border-b-dashed">Basic TreeView</p>
        <TreeView
          items={treeData}
          onSelect={(item) => {
            console.log(item);
          }}
        />
      </div>

      <div>
        <p className="text-md font-semibold border-b-dashed">Default Selected and Expanded</p>
        <TreeView
          items={treeData}
          defaultSelectedId="button"
          defaultExpandedIds={["tree", "src", "components"]}
          showIcons
          onSelect={(item) => {
            console.log(item);
          }}
        />
      </div>
    </section>
  );
}
