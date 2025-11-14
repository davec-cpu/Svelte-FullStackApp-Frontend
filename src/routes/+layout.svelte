<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>	
	<h1 class="text-center text-2xl py-4 uppercase font-bold text-amber-600 bg-amber-200">
		<a href="/dishes">
			Menu
		</a>
	</h1>
</header>
{@render children()}
