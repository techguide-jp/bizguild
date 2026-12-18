<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import type { RouteId } from '$app/types';
	import { cn } from '$lib/utils';
	import * as Avatar from '$lib/components/ui/avatar';
	import { Switch } from '$lib/components/ui/switch';
	import { currentUser } from '$lib/mock';
	import { uiMode } from '$lib/stores/uiMode.svelte';
	import {
		LayoutDashboard,
		Package,
		MessageSquare,
		Briefcase,
		ShoppingCart,
		Coins,
		User,
		Palette,
		Shield,
		Heart,
		Search,
		Users,
		Bookmark,
		Rss,
		X,
		Store,
		Compass,
		BarChart3
	} from 'lucide-svelte';

	type NavItem = {
		href: RouteId;
		label: string;
		icon: typeof LayoutDashboard;
	};

	interface Props {
		class?: string;
		onClose?: () => void;
	}

	let { class: className, onClose }: Props = $props();

	// 提供モードのナビ
	const providerNavItems = [
		{ href: '/app/dashboard', label: 'ダッシュボード', icon: LayoutDashboard },
		{ href: '/app/analytics', label: '分析', icon: BarChart3 },
		{ href: '/app/products', label: '商品管理', icon: Package },
		{ href: '/app/room', label: 'おすすめ', icon: Heart },
		{ href: '/app/inquiries', label: '相談', icon: MessageSquare },
		{ href: '/app/deals', label: '案件', icon: Briefcase },
		{ href: '/app/orders', label: '注文', icon: ShoppingCart }
	] satisfies readonly NavItem[];

	// 探索モードのナビ
	const seekerNavItems = [
		{ href: '/app/dashboard', label: 'ダッシュボード', icon: LayoutDashboard },
		{ href: '/app/discover', label: '探す', icon: Search },
		{ href: '/app/following', label: 'フォロー中', icon: Users },
		{ href: '/app/bookmarks', label: 'ブックマーク', icon: Bookmark },
		{ href: '/app/feed', label: 'フィード', icon: Rss },
		{ href: '/app/orders', label: '購入履歴', icon: ShoppingCart }
	] satisfies readonly NavItem[];

	// 共通ナビ
	const commonNavItems = [
		{ href: '/app/points', label: 'ポイント', icon: Coins }
	] satisfies readonly NavItem[];

	const settingsItems = [
		{ href: '/app/settings/profile', label: 'プロフィール', icon: User },
		{ href: '/app/settings/theme', label: 'テーマ設定', icon: Palette }
	] satisfies readonly NavItem[];

	const adminItems = [
		{ href: '/app/admin', label: '管理者', icon: Shield }
	] satisfies readonly NavItem[];

	function isActive(href: string): boolean {
		return page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	}

	function handleModeToggle() {
		uiMode.toggle();
	}

	// 現在のモードに応じたナビアイテム
	const navItems = $derived(uiMode.current === 'PROVIDER' ? providerNavItems : seekerNavItems);
</script>

<aside class={cn('flex h-full w-64 flex-col border-r bg-card', className)}>
	<!-- Header -->
	<div class="flex h-16 items-center justify-between border-b px-4">
		<a href={resolve('/app/dashboard')} class="flex items-center gap-2.5">
			<div
				class="shadow-soft flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-pink-400 text-primary-foreground"
			>
				<span class="text-sm font-bold">B</span>
			</div>
			<span class="text-lg font-semibold tracking-tight">BizGuild</span>
		</a>
		{#if onClose}
			<button onclick={onClose} class="rounded-xl p-1.5 hover:bg-accent lg:hidden">
				<X class="h-5 w-5" />
			</button>
		{/if}
	</div>

	<!-- Mode Toggle -->
	<div class="border-b px-4 py-3">
		<div class="flex items-center justify-between">
			<button
				onclick={handleModeToggle}
				class={cn(
					'flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all',
					uiMode.current === 'PROVIDER'
						? 'bg-gradient-to-r from-pink-100 to-rose-100 text-rose-600'
						: 'bg-gradient-to-r from-emerald-100 to-teal-100 text-teal-600'
				)}
			>
				{#if uiMode.current === 'PROVIDER'}
					<Store class="h-4 w-4" />
					<span>提供モード</span>
				{:else}
					<Compass class="h-4 w-4" />
					<span>探索モード</span>
				{/if}
			</button>
			<Switch checked={uiMode.current === 'SEEKER'} onCheckedChange={handleModeToggle} />
		</div>
		<p class="mt-1.5 text-xs text-muted-foreground">
			{uiMode.current === 'PROVIDER' ? 'サービスを提供・販売' : '協業先・サービスを探す'}
		</p>
	</div>

	<!-- Navigation -->
	<nav class="flex-1 space-y-1 overflow-y-auto p-4">
		<div
			class="mb-2 px-2 text-[11px] font-semibold tracking-wider text-muted-foreground/70 uppercase"
		>
			メイン
		</div>
		{#each navItems as item (item.href)}
			<a
				href={resolve(item.href)}
				onclick={onClose}
				class={cn(
					'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
					isActive(item.href)
						? 'shadow-soft bg-primary text-primary-foreground'
						: 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
				)}
			>
				<item.icon class="h-4 w-4" />
				{item.label}
			</a>
		{/each}

		{#each commonNavItems as item (item.href)}
			<a
				href={resolve(item.href)}
				onclick={onClose}
				class={cn(
					'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
					isActive(item.href)
						? 'shadow-soft bg-primary text-primary-foreground'
						: 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
				)}
			>
				<item.icon class="h-4 w-4" />
				{item.label}
			</a>
		{/each}

		<div
			class="mt-6 mb-2 px-2 text-[11px] font-semibold tracking-wider text-muted-foreground/70 uppercase"
		>
			設定
		</div>
		{#each settingsItems as item (item.href)}
			<a
				href={resolve(item.href)}
				onclick={onClose}
				class={cn(
					'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
					isActive(item.href)
						? 'shadow-soft bg-primary text-primary-foreground'
						: 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
				)}
			>
				<item.icon class="h-4 w-4" />
				{item.label}
			</a>
		{/each}

		{#if currentUser.isAdmin}
			<div
				class="mt-6 mb-2 px-2 text-[11px] font-semibold tracking-wider text-muted-foreground/70 uppercase"
			>
				管理
			</div>
			{#each adminItems as item (item.href)}
				<a
					href={resolve(item.href)}
					onclick={onClose}
					class={cn(
						'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
						isActive(item.href)
							? 'shadow-soft bg-primary text-primary-foreground'
							: 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
					)}
				>
					<item.icon class="h-4 w-4" />
					{item.label}
				</a>
			{/each}
		{/if}
	</nav>

	<!-- User -->
	<div class="border-t p-4">
		<a
			href={resolve('/u/[slug]', { slug: currentUser.slug })}
			class="flex items-center gap-3 rounded-xl p-2.5 transition-all hover:bg-accent"
		>
			<Avatar.Root class="h-9 w-9 ring-2 ring-primary/20">
				<Avatar.Image src={currentUser.avatarUrl} alt={currentUser.name} />
				<Avatar.Fallback class="bg-gradient-to-br from-primary/80 to-pink-400/80 text-white"
					>{currentUser.name.slice(0, 2)}</Avatar.Fallback
				>
			</Avatar.Root>
			<div class="flex-1 truncate">
				<p class="truncate text-sm font-medium">{currentUser.name}</p>
				<p class="truncate text-xs text-muted-foreground">{currentUser.email}</p>
			</div>
		</a>
	</div>
</aside>
