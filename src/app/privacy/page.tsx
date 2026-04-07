import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "隐私政策 - 课堂计分板",
  description: "课堂计分板隐私政策",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-orange-500 hover:text-orange-600 font-medium mb-8"
        >
          &larr; 返回计分板
        </Link>

        <h1 className="text-3xl font-black text-gray-800 mb-8">隐私政策</h1>

        <div className="prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed">
          <p>最后更新日期：2026年4月7日</p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">1. 信息收集</h2>
          <p>
            课堂计分板（&quot;本应用&quot;）是一个纯客户端的在线工具。我们不会收集、存储或传输您的任何个人信息到我们的服务器。所有数据（包括小组名称和分数）仅存储在您的浏览器本地存储（localStorage）中。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">2. 本地存储</h2>
          <p>
            本应用使用浏览器的localStorage功能来保存您的计分板数据。这些数据仅保存在您的设备上，不会被发送到任何服务器。您可以随时通过清除浏览器数据来删除这些信息。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">3. 第三方服务</h2>
          <p>
            本应用使用Google AdSense来展示广告。Google可能会使用Cookie和类似技术来提供与您兴趣相关的广告。有关Google如何使用数据的更多信息，请访问Google的隐私政策。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">4. Cookie</h2>
          <p>
            本应用本身不使用Cookie。但第三方广告服务（如Google AdSense）可能会使用Cookie。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">5. 儿童隐私</h2>
          <p>
            本应用适合所有年龄段使用。我们不会有意收集任何儿童的个人信息。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">6. 政策变更</h2>
          <p>
            我们可能会不时更新本隐私政策。任何变更将在此页面上发布。
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-8">7. 联系我们</h2>
          <p>
            如果您对本隐私政策有任何疑问，请通过ToolboxLite网站与我们联系。
          </p>
        </div>
      </div>
    </div>
  );
}
