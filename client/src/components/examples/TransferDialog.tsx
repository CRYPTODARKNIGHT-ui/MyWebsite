import { useState } from 'react';
import TransferDialog from '../TransferDialog';
import { Button } from '@/components/ui/button';

export default function TransferDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Transfer Dialog</Button>
      <TransferDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
