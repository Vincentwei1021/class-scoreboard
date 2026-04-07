import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "服务条款 - 课堂计分板",
  description: "课堂计分板服务条款",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-orange-500 hover:text-orange-600 font-medium mb-8"
        >
          &larr; 返回计分板
        </Link>

        <h1 className="text-3xl font-black text-gray-800 mb-8">服务条款</h1>

        <div className="prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed">
          <p>最后更新日期：2026年4月7日</p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">1. 服务说明</h2>
          <p>
            课堂计分板（&quot;本服务&quot;）是由ToolboxLite提供的免费在线课堂计分工具。本服务旨在为教师和教育工作者提供便捷的课堂小组竞赛计分功能。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">2. 使用条件</h2>
          <p>
            使用本服务即表示您同意以下条款。本服务免费提供，您可以自由使用。我们保留随时修改或终止服务的权利。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">3. 数据存储</h2>
          <p>
            本服务的所有数据存储在您的本地浏览器中。我们不对因浏览器数据丢失而导致的任何损失承担责任。建议您定期备份重要数据。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">4. 免责声明</h2>
          <p>
            本服务按&quot;原样&quot;提供，不提供任何明示或暗示的保证。我们不对使用本服务产生的任何直接或间接损失承担责任。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">5. 知识产权</h2>
          <p>
            本服务的所有内容、设计和代码均受知识产权法律保护。未经授权，不得复制、修改或分发本服务的任何部分。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">6. 条款变更</h2>
          <p>
            我们保留随时修改这些条款的权利。继续使用本服务即表示您接受修改后的条款。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">7. 联系方式</h2>
          <p>
            如果您对这些条款有任何疑问，请通过ToolboxLite网站与我们联系。
          </p>
        </div>
      </div>
    </div>
  );
}
