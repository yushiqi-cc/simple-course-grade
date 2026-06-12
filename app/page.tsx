import { Button } from "@/components/ui/Button";
import { ArrowRight, BookOpen, TrendingUp, Award } from "lucide-react";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <section className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
          <BookOpen className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
          简绩
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          简单高效的成绩管理工具
        </p>
        <p className="text-lg text-muted-foreground mb-8">
          轻松记录、分析和追踪您的学习成绩，让数据驱动您的进步
        </p>
        <Button size="lg">
          开始使用
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </section>

      <section className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:shadow-primary/5">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">记录成绩</h3>
            <p className="text-sm text-muted-foreground">
              简单快捷地录入您的考试成绩和课程分数
            </p>
          </div>

          <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:shadow-primary/5">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">数据分析</h3>
            <p className="text-sm text-muted-foreground">
              可视化分析您的学习趋势和成绩变化
            </p>
          </div>

          <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:shadow-primary/5">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">目标追踪</h3>
            <p className="text-sm text-muted-foreground">
              设定学习目标，追踪进度，见证成长
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-2xl mx-auto mt-16">
        <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">欢迎使用简绩</h2>
          <p className="text-muted-foreground mb-6">
            让成绩管理变得简单，让学习更有动力
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button>立即体验</Button>
            <Button variant="outline">了解更多</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
