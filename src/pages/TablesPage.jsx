import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import DataTable from "../components/DataTable";
import { holdingTableColumns } from "../data/holdingTableColumns";
import { holdings } from "../data/holdings";

export default function TablesPage() {
  const [search, setSearch] = useState("");

  const filteredHoldings = holdings.filter((holding) =>
    Object.values(holding).some((value) =>
      value.toLocaleLowerCase("tr").includes(search.toLocaleLowerCase("tr")),
    ),
  );

  return (
    <DashboardLayout
      activePage="tables"
      searchValue={search}
      onSearchChange={setSearch}
    >
      <div className="container-fluid px-4">
        <h1 className="mt-4">Tablolar</h1>
        <ol className="breadcrumb mb-4">
          <li className="breadcrumb-item">
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li className="breadcrumb-item active">Tablolar</li>
        </ol>
        <div className="card mb-4">
          <div className="card-body">
            İştirak verilerini arayabilir, sütunlara göre sıralayabilir ve
            sayfalayabilirsiniz.
          </div>
        </div>
        <section className="card mb-4">
          <div className="card-header">
            <span className="dashboard-card-icon" aria-hidden="true">
              ▤
            </span>
            İştirak Veri Tablosu
          </div>
          <div className="card-body">
            <DataTable
              columns={holdingTableColumns}
              rows={filteredHoldings}
              rowKey="name"
            />
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
