import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function BudgetsPage() {
  return (
    <div className="w-full p-4">
      <div className="flex justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Budgets</h2>
        <Button>Add Budget</Button>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Food</CardTitle>
            <CardDescription>$500 / 000</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={50} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Transportation</CardTitle>
            <CardDescription>$200 / $500</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={40} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Housing</CardTitle>
            <CardDescription>000 / 500</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={66} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Entertainment</CardTitle>
            <CardDescription>00 / $200</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={50} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

