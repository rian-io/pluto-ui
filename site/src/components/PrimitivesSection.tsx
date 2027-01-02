import { useState } from "react";
import {
  Bell,
  Bold,
  ChevronsUpDown,
  Info,
  Italic,
  Settings,
  Sparkles,
  Underline,
} from "lucide-react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@rian-io/pluto-ui";
import { Alert, AlertDescription, AlertTitle } from "@rian-io/pluto-ui";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@rian-io/pluto-ui";
import { AspectRatio } from "@rian-io/pluto-ui";
import { Avatar, AvatarFallback } from "@rian-io/pluto-ui";
import { Badge } from "@rian-io/pluto-ui";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@rian-io/pluto-ui";
import { Button } from "@rian-io/pluto-ui";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@rian-io/pluto-ui";
import { Checkbox } from "@rian-io/pluto-ui";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@rian-io/pluto-ui";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@rian-io/pluto-ui";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@rian-io/pluto-ui";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@rian-io/pluto-ui";
import { Input } from "@rian-io/pluto-ui";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@rian-io/pluto-ui";
import { Label } from "@rian-io/pluto-ui";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@rian-io/pluto-ui";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@rian-io/pluto-ui";
import { Progress } from "@rian-io/pluto-ui";
import { RadioGroup, RadioGroupItem } from "@rian-io/pluto-ui";
import { ScrollArea } from "@rian-io/pluto-ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@rian-io/pluto-ui";
import { Separator } from "@rian-io/pluto-ui";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@rian-io/pluto-ui";
import { Skeleton } from "@rian-io/pluto-ui";
import { Slider } from "@rian-io/pluto-ui";
import { Switch } from "@rian-io/pluto-ui";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@rian-io/pluto-ui";
import { Textarea } from "@rian-io/pluto-ui";
import { Toggle } from "@rian-io/pluto-ui";
import { ToggleGroup, ToggleGroupItem } from "@rian-io/pluto-ui";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@rian-io/pluto-ui";

export function PrimitivesSection() {
  const [edition, setEdition] = useState("paperback");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [accepted, setAccepted] = useState(true);
  const [density, setDensity] = useState([65]);
  const [plan, setPlan] = useState("editorial");
  const [otp, setOtp] = useState("4281");
  const [collapsibleOpen, setCollapsibleOpen] = useState(false);

  return (
    <section id="primitives" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Interactive Showcase
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Accessible primitives in action
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Explore the 14 core primitives alongside secondary form, overlay,
          navigation, and feedback components. Every control supports keyboard
          navigation and focus rings out of the box.
        </p>
      </div>

      <Tabs defaultValue="core" className="space-y-6">
        <TabsList className="grid w-full max-w-lg grid-cols-3">
          <TabsTrigger value="core">Core (14)</TabsTrigger>
          <TabsTrigger value="forms">Forms &amp; Overlays</TabsTrigger>
          <TabsTrigger value="navigation">Navigation &amp; Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="core" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Button, Badge &amp; Tooltip
                </CardTitle>
                <CardDescription>
                  Action hierarchy, semantic pills, and accessible hover hints.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
                <Separator />
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Alert</Badge>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="sm" className="ml-auto">
                        Hover for tooltip
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      Token-aware popover surface
                    </TooltipContent>
                  </Tooltip>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Input, Label &amp; Select
                </CardTitle>
                <CardDescription>
                  Form fields paired with explicit labels and Radix Select.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="showcase-title">Collection title</Label>
                  <Input
                    id="showcase-title"
                    defaultValue="Autumn Monograph Series"
                    placeholder="Enter a title"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="showcase-edition">Edition format</Label>
                  <Select value={edition} onValueChange={setEdition}>
                    <SelectTrigger id="showcase-edition">
                      <SelectValue placeholder="Choose format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paperback">
                        Softcover Paperback
                      </SelectItem>
                      <SelectItem value="hardcover">
                        Clothbound Hardcover
                      </SelectItem>
                      <SelectItem value="digital">Digital Monograph</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Dialog &amp; Sheet overlays
                </CardTitle>
                <CardDescription>
                  Focus-trapped modal dialog and slide-over drawer panel.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Open Dialog</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Publish catalogue entry</DialogTitle>
                      <DialogDescription>
                        This modal uses Pluto surface tokens and returns focus
                        to the trigger when closed.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2 py-2">
                      <Label htmlFor="dialog-note">Editor note</Label>
                      <Input
                        id="dialog-note"
                        placeholder="Add an optional release note..."
                      />
                    </div>
                    <DialogFooter>
                      <Button
                        type="button"
                        onClick={() => toast.success("Entry marked as ready")}
                      >
                        Confirm
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="secondary">Open Sheet</Button>
                  </SheetTrigger>
                  <SheetContent>
                    <SheetHeader>
                      <SheetTitle>Quick inspector</SheetTitle>
                      <SheetDescription>
                        Slide-over panels work great for filters, drawers, and
                        detail previews.
                      </SheetDescription>
                    </SheetHeader>
                    <div className="mt-6 space-y-4 text-sm text-muted-foreground">
                      <p>
                        All colors inherit from{" "}
                        <code className="pluto-code-block text-foreground">
                          --background
                        </code>{" "}
                        and{" "}
                        <code className="pluto-code-block text-foreground">
                          --border
                        </code>
                        .
                      </p>
                      <Separator />
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>HM</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">
                            Hana Mori
                          </p>
                          <p className="text-xs">Editorial Lead</p>
                        </div>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Avatar, AspectRatio &amp; Skeleton
                </CardTitle>
                <CardDescription>
                  Media containers, identity avatars, and loading placeholders.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 items-center gap-4">
                <AspectRatio
                  ratio={16 / 10}
                  className="flex flex-col items-center justify-center rounded-lg border border-border bg-gradient-to-br from-sakura/60 via-lavender/35 to-warm-cream p-3 text-center"
                >
                  <Sparkles
                    className="mb-1 size-5 text-deep-wine"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-deep-wine">
                    16:10 Frame
                  </span>
                </AspectRatio>

                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-9 border border-border">
                      <AvatarFallback className="bg-sakura text-xs font-semibold text-deep-wine">
                        PL
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1.5 flex-1">
                      <Skeleton className="h-3 w-24" />
                      <Skeleton className="h-2.5 w-16" />
                    </div>
                  </div>
                  <Skeleton className="h-2.5 w-full" />
                  <Skeleton className="h-2.5 w-4/5" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="forms" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Checkbox, Switch &amp; Slider
                </CardTitle>
                <CardDescription>
                  Interactive boolean toggles and continuous range control.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <Label htmlFor="showcase-switch" className="cursor-pointer">
                    Weekly editorial digest
                  </Label>
                  <Switch
                    id="showcase-switch"
                    checked={emailAlerts}
                    onCheckedChange={setEmailAlerts}
                  />
                </div>

                <div className="flex items-center gap-2.5">
                  <Checkbox
                    id="showcase-check"
                    checked={accepted}
                    onCheckedChange={(v) => setAccepted(v === true)}
                  />
                  <Label htmlFor="showcase-check" className="cursor-pointer">
                    Include print archival metadata
                  </Label>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Reading density</span>
                    <span className="font-semibold text-foreground">
                      {density[0] ?? 65}%
                    </span>
                  </div>
                  <Slider
                    value={density}
                    onValueChange={setDensity}
                    max={100}
                    step={5}
                    aria-label="Reading density"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  RadioGroup, Textarea &amp; InputOTP
                </CardTitle>
                <CardDescription>
                  Multi-choice selection, notes, and one-time verification code.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup
                  value={plan}
                  onValueChange={setPlan}
                  className="flex flex-wrap gap-4"
                >
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="editorial" id="r-editorial" />
                    <Label htmlFor="r-editorial">Editorial</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="archive" id="r-archive" />
                    <Label htmlFor="r-archive">Archive</Label>
                  </div>
                </RadioGroup>

                <Textarea
                  rows={2}
                  defaultValue="Short editorial note with soft focus ring."
                  aria-label="Editorial note"
                />

                <div className="space-y-1.5">
                  <Label>Verification PIN</Label>
                  <InputOTP maxLength={4} value={otp} onChange={setOtp}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="text-base">
                  Menus, Popover, HoverCard &amp; Toggles
                </CardTitle>
                <CardDescription>
                  Contextual overlays and formatting toggles built on Radix UI.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Settings className="size-3.5" aria-hidden="true" />
                      Actions
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuLabel>Document</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={() => toast.info("Duplicated draft")}
                    >
                      Duplicate draft
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onSelect={() => toast.info("Exported markdown")}
                    >
                      Export Markdown
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm">
                      Open Popover
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 text-sm">
                    <p className="font-semibold text-foreground">
                      Soft editorial surface
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Popovers position automatically and stay inside the
                      viewport.
                    </p>
                  </PopoverContent>
                </Popover>

                <HoverCard>
                  <HoverCardTrigger asChild>
                    <Button variant="link" size="sm" className="px-2">
                      @alder-press
                    </Button>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-64 text-sm">
                    <p className="font-semibold text-foreground">
                      Alder &amp; Loom Press
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Independent art books and monographs published since 2018.
                    </p>
                  </HoverCardContent>
                </HoverCard>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm">
                      Archive draft
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Archive this draft?</AlertDialogTitle>
                      <AlertDialogDescription>
                        You can restore archived items later from the editorial
                        vault.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => toast.success("Draft archived")}
                      >
                        Archive
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <div className="ml-auto flex items-center gap-2">
                  <Toggle aria-label="Toggle bold" variant="outline" size="sm">
                    <Bold className="size-3.5" />
                  </Toggle>
                  <ToggleGroup type="multiple" variant="outline" size="sm">
                    <ToggleGroupItem value="italic" aria-label="Toggle italic">
                      <Italic className="size-3.5" />
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="underline"
                      aria-label="Toggle underline"
                    >
                      <Underline className="size-3.5" />
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="navigation" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Accordion &amp; Collapsible
                </CardTitle>
                <CardDescription>
                  Smooth height animations bound to Pluto keyframes.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Accordion type="single" collapsible defaultValue="item-1">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>
                      Why CSS-first tokens in Tailwind v4?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Consumers import one stylesheet with zero build-time
                      JavaScript config plugins.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>
                      Are the editorial components router-agnostic?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Yes — every link accepts native href, onClick, asChild, or
                      renderLink.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Collapsible
                  open={collapsibleOpen}
                  onOpenChange={setCollapsibleOpen}
                  className="rounded-lg border border-border p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      Release notes preview
                    </span>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm" className="gap-1">
                        {collapsibleOpen ? "Hide" : "Show"}
                        <ChevronsUpDown
                          className="size-3.5"
                          aria-hidden="true"
                        />
                      </Button>
                    </CollapsibleTrigger>
                  </div>
                  <CollapsibleContent className="pt-2 text-xs text-muted-foreground">
                    v0.5.0 adds this interactive showcase and exports URL
                    sanitization helpers from the package root.
                  </CollapsibleContent>
                </Collapsible>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Alert, Breadcrumb, Pagination &amp; Toast
                </CardTitle>
                <CardDescription>
                  Wayfinding controls and non-intrusive user feedback.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#top">Pluto</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#primitives">
                        Primitives
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Feedback</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>

                <Alert>
                  <Info className="size-4" />
                  <AlertTitle>Self-hosted typography</AlertTitle>
                  <AlertDescription>
                    Outfit and Zen Maru Gothic ship directly with the token
                    stylesheet.
                  </AlertDescription>
                </Alert>

                <ScrollArea className="h-20 rounded-md border border-border p-3 text-xs text-muted-foreground">
                  <p className="mb-2">
                    ScrollArea wraps long lists with a subtle custom scrollbar
                    that stays consistent across operating systems.
                  </p>
                  <p>
                    Use it for side panels, release notes, or compact metadata
                    drawers without breaking layout rhythm.
                  </p>
                </ScrollArea>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Pagination className="mx-0 w-auto">
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious href="#primitives" />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#primitives" isActive>
                          1
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#primitives">2</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#primitives" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>

                  <Button
                    type="button"
                    size="sm"
                    className="gap-1.5"
                    onClick={() =>
                      toast("Pluto UI v0.5.0", {
                        description: "Sonner toasts adapt to light & dark mode.",
                      })
                    }
                  >
                    <Bell className="size-3.5" aria-hidden="true" />
                    Show Toast
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
