import React from "react";
import { getContactMessages } from "@/lib/admin/getContactMessages";

export default async function AdminMessagesPage() {
  const data = await getContactMessages();
  const messages = data?.contactMessages?.nodes || [];

  return (
    <main className="min-h-screen bg-[#040b14] text-white p-8 md:p-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
          <div>
            <h1 className="text-3xl text-white! font-bold tracking-tight">
              Admin <span className="text-ip-primary">Inbox</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Client messages fetched directly from WordPress backend via
              GraphQL.
            </p>
          </div>
          <span className="bg-ip-primary/10 text-ip-primary border border-ip-primary/30 px-4 py-1.5 rounded-full text-sm font-medium">
            {messages.length} Messages
          </span>
        </div>

        {/* Messages List */}
        {messages.length === 0 ? (
          <div className="text-center py-20 bg-[#0b1329] rounded-2xl border border-white/10">
            <p className="text-gray-400">No messages found in the database.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="bg-[#0b1329] border border-white/10 rounded-2xl p-6 transition-all hover:border-ip-primary/40 shadow-xl"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-400!">
                    {msg.title}
                  </h3>
                  <span className="text-xs text-gray-400 bg-black/30 px-3 py-1 rounded-full">
                    {new Date(msg.date).toLocaleDateString()}
                  </span>
                </div>

                {/* Message Content (Clean HTML render or text) */}
                <div
                  className="text-gray-300 text-sm leading-relaxed bg-black/20 p-4 rounded-xl border border-white/5"
                  dangerouslySetInnerHTML={{ __html: msg.content }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
