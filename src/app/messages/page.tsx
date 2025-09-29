import { conversations, messages, users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Send, Paperclip, Smile } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function MessagesPage() {
    const currentUser = users[3]; // Mock current user

  return (
    <div className="h-[calc(100vh-4rem)] flex bg-card">
      {/* Sidebar with conversations */}
      <div className="w-full md:w-1/3 border-r flex flex-col">
        <div className="p-4 border-b">
          <h1 className="text-2xl font-bold">Messages</h1>
          <div className="relative mt-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search messages" className="pl-8" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          {conversations.map((conv, index) => (
            <Link href="#" key={conv.id}>
              <div className={cn(
                  "p-4 flex gap-4 items-center cursor-pointer hover:bg-secondary",
                  index === 1 && "bg-secondary" // Highlight active conversation
                )}>
                <Avatar>
                  <AvatarImage src={conv.participant.avatarUrl} />
                  <AvatarFallback>{conv.participant.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold truncate">{conv.participant.name}</p>
                    <p className="text-xs text-muted-foreground">{conv.lastMessageTimestamp}</p>
                  </div>
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                    {conv.unreadCount > 0 && (
                      <Badge className="bg-primary text-primary-foreground">{conv.unreadCount}</Badge>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </ScrollArea>
      </div>

      {/* Main chat window */}
      <div className="w-2/3 flex-col hidden md:flex">
        <div className="p-4 border-b flex items-center gap-4">
            <Avatar>
              <AvatarImage src={conversations[1].participant.avatarUrl} />
              <AvatarFallback>{conversations[1].participant.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-bold">{conversations[1].participant.name}</p>
              <p className="text-sm text-green-500">Online</p>
            </div>
        </div>

        <ScrollArea className="flex-1 p-6 bg-background">
            <div className="flex flex-col gap-4">
                {messages.map((msg) => (
                    <div key={msg.id} className={cn("flex items-end gap-2", msg.sender === 'user' ? 'justify-end' : 'justify-start')}>
                        {msg.sender !== 'user' && <Avatar className="h-8 w-8"><AvatarImage src={msg.avatarUrl} /></Avatar>}
                        <div className={cn("max-w-md p-3 rounded-lg shadow-sm", msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary')}>
                            <p>{msg.text}</p>
                            <p className="text-xs opacity-70 mt-1 text-right">{msg.timestamp}</p>
                        </div>
                        {msg.sender === 'user' && <Avatar className="h-8 w-8"><AvatarImage src={currentUser.avatarUrl} /></Avatar>}
                    </div>
                ))}
            </div>
        </ScrollArea>

        <div className="p-4 border-t bg-card">
            <div className="relative">
                <Input placeholder="Type your message..." className="pr-24 h-12" />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <Button variant="ghost" size="icon"><Smile /></Button>
                    <Button variant="ghost" size="icon"><Paperclip /></Button>
                    <Button size="icon" className="bg-primary hover:bg-primary/90"><Send /></Button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
