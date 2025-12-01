"use client"

import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLocale } from '@/lib/i18n';
import { toast } from 'sonner';

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  
  const switchLocale = (newLocale: 'en' | 'ar') => {
    setLocale(newLocale);
    toast.success(`Language switched to ${newLocale === 'ar' ? 'Arabic' : 'English'}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Globe className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem 
          onClick={() => switchLocale('en')}
          className={locale === 'en' ? 'bg-accent' : ''}
        >
          English {locale === 'en' && '✓'}
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => switchLocale('ar')}
          className={locale === 'ar' ? 'bg-accent' : ''}
        >
          العربية {locale === 'ar' && '✓'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
