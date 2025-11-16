import { useState, useEffect } from "react";
import axios from "axios";
import { HiMail, HiInbox, HiUserCircle } from "react-icons/hi";
// Attachment Renderer
function AttachmentView({ attachment }) {
  const isImage = attachment.mimeType?.startsWith("image");

  return (
    <div className="mt-2">
      {isImage ? (
        <img
          src={attachment.url}
          alt={attachment.filename}
          className="rounded-lg max-w-xs border"
        />
      ) : (
        <a
          href={attachment.url}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-purple-600 underline"
        >
          {attachment.filename} (Download)
        </a>
      )}
    </div>
  );
}

export default function EmailDashboard() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);

  const [replyText, setReplyText] = useState("");
  const [replyAttachments, setReplyAttachments] = useState([]);
  const [sendingReply, setSendingReply] = useState(false);

  // ---------------------------------------------------
  // 1. FETCH ALL TICKETS
  // ---------------------------------------------------
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/tickets");
        setTickets(res.data.tickets || []);
      } catch (err) {
        console.error("Error fetching tickets", err);
      } finally {
        setLoadingTickets(false);
      }
    };

    fetchTickets();
  }, []);

  // ---------------------------------------------------
  // 2. FETCH ALL MESSAGES FOR SELECTED TICKET
  // ---------------------------------------------------
  const loadMessages = async (ticket) => {
    setSelectedTicket(ticket);
    setLoadingMessages(true);

    try {
      const res = await axios.get(
        `http://localhost:5000/api/messages/${ticket._id}`
      );
      setMessages(res.data.messages || []);
    } catch (err) {
      console.error("Error fetching messages", err);
    } finally {
      setLoadingMessages(false);
    }
  };

  // ---------------------------------------------------
  // 3. AGENT REPLY (SEND EMAIL + SAVE MESSAGE)
  // ---------------------------------------------------
  const sendReply = async () => {
    if (!replyText.trim()) return;

    setSendingReply(true);

    try {
      const form = new FormData();
      form.append("message", replyText);

      replyAttachments.forEach((file) =>
        form.append("attachments", file)
      );

      await axios.post(
        `http://localhost:5000/api/messages/reply/${selectedTicket._id}`,
        form,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setReplyText("");
      setReplyAttachments([]);

      // Refresh messages after sending
      await loadMessages(selectedTicket);
    } catch (err) {
      console.error("Error sending reply", err);
    } finally {
      setSendingReply(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm p-6">
        <h1 className="text-2xl font-bold text-purple-600">QueryDesk</h1>

        <nav className="mt-8 space-y-3">
          <button className="flex items-center gap-3 px-4 py-2 w-full rounded-lg hover:bg-gray-100">
            <HiInbox className="text-gray-600 text-xl" />
            <span className="text-gray-700">All Tickets</span>
          </button>

          <button className="flex items-center gap-3 px-4 py-2 w-full rounded-lg hover:bg-gray-100">
            <HiMail className="text-gray-600 text-xl" />
            <span className="text-gray-700">Email Inbox</span>
          </button>

        </nav>

        <div className="mt-auto pt-6">
          <div className="flex items-center gap-3 px-4 py-2 bg-gray-100 rounded-lg">
            <HiUserCircle className="text-3xl text-gray-500" />
            <div>
              <p className="font-medium">Harsh Singh</p>
              <p className="text-xs text-gray-500">Support Agent</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Ticket List */}
      <section className="w-96 bg-white border-r px-5 py-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Email Tickets</h2>

        {loadingTickets ? (
          <p className="text-gray-500">Loading tickets...</p>
        ) : (
          <div className="space-y-3">
            {tickets.map((t) => (
              <div
                key={t._id}
                onClick={() => loadMessages(t)}
                className="bg-gray-50 p-4 rounded-xl shadow-sm cursor-pointer border hover:shadow-md transition"
              >
                <p className="text-sm text-purple-600 font-medium">
                  {t.subject}
                </p>
                <p className="text-sm text-gray-600">{t.customerEmail}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(t.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Ticket Detail Panel */}
      <main className="flex-1 p-6 flex flex-col">
        {selectedTicket ? (
          <>
            <header className="border-b pb-4 mb-6">
              <h2 className="text-2xl font-semibold">
                {selectedTicket.subject}
              </h2>
              <p className="text-gray-500">{selectedTicket.customerEmail}</p>
            </header>

            {/* Message View */}
            <div className="flex-1 overflow-y-auto space-y-4">
              {loadingMessages ? (
                <p className="text-gray-400">Loading messages...</p>
              ) : messages.length === 0 ? (
                <p className="text-gray-500">No messages found.</p>
              ) : (
                messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`max-w-lg p-3 rounded-xl text-sm ${
                      msg.sender === "agent"
                        ? "bg-purple-600 text-white ml-auto"
                        : "bg-gray-200 text-gray-800"
                    }`}
                  >
                    {/* Message Text */}
                    {msg.body}

                    {/* Attachments */}
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {msg.attachments.map((att, idx) => (
                          <AttachmentView key={idx} attachment={att} />
                        ))}
                      </div>
                    )}

                    <div className="text-xs opacity-60 mt-1">
                      {new Date(msg.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Reply Box */}
            <footer className="mt-4 border-t pt-4">
              <div className="flex flex-col gap-3">
                {/* Textbox */}
                <input
                  type="text"
                  placeholder="Type a reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border focus:outline-purple-500"
                />

                {/* Attachment Input */}
                <input
                  type="file"
                  multiple
                  onChange={(e) => setReplyAttachments([...e.target.files])}
                  className="text-sm"
                />

                {/* Send Button */}
                <button
                  onClick={sendReply}
                  disabled={sendingReply}
                  className="px-6 py-3 bg-purple-600 text-white rounded-xl shadow hover:bg-purple-700 disabled:opacity-50"
                >
                  {sendingReply ? "Sending..." : "Send"}
                </button>
              </div>
            </footer>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-gray-400">
            Select a ticket to view details
          </div>
        )}
      </main>
    </div>
  );
}
