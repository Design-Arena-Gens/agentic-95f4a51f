import { Overview } from "@/components/charts/bar-chart";
import { OverviewPie } from "@/components/charts/pie-chart";
import { OverviewLine } from "@/components/charts/line-chart";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="w-full p-4">
      <h2 className="text-3xl font-bold tracking-tight">Reports</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Income vs. Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <Overview />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <OverviewPie />
          </CardContent>
        </Card>
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Spending Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <OverviewLine />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

