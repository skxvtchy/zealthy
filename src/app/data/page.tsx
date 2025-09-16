import { Table } from "@/components/table";

export default function Data() {
  return (
    <div className="pt-12 px-4 justify-center">
      <h1 className="text-2xl font-semibold pb-4">Data Table</h1>
      <div className="w-full">
        <Table />
      </div>
    </div>
  );
}
