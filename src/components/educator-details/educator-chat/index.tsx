"use client"

import { useState } from "react"
import { mockChatConversations, mockMessages } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/welcome-card"
import { ChatWindow } from "./chat-window"
import { ConversationList } from "./conversation"

export default function EducatorChat() {
 const [selectedConversation, setSelectedConversation] = useState(mockChatConversations[0].id)
     const [messageInput, setMessageInput] = useState("")
 
     const currentMessages = mockMessages.filter((m) => m.conversationId === selectedConversation)
     const currentConversation = mockChatConversations.find((c) => c.id === selectedConversation)
 
     return (
         <div className="min-h-screen bg-background">
             <div className="container mx-auto px-4 py-8">
                 <div className="space-y-6">
 
                     <PageHeader
                         title="Messages"
                         description="Chat with your educators" />
 
                     <div className="grid md:grid-cols-3 gap-6 h-[600px]">
                         {/* Conversations List */}
 
                         <ConversationList
                             conversations={mockChatConversations}
                             selectedConversationId={selectedConversation}
                             onSelect={setSelectedConversation}
                         />
 
                         {/* Chat Window */}
 
                         <ChatWindow
                             conversation={currentConversation}
                             messages={currentMessages}
                             messageInput={messageInput}
                             onMessageChange={setMessageInput}
                             onSend={() => setMessageInput("")}
                         />
                         
                     </div>
                 </div>
             </div>
         </div>
     )
}
