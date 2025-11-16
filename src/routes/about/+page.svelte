<script>
	import { getPosts } from '../helpers.remote';
	let isOpen = $state(false);
</script>

<h1>Arthur is cool!</h1>
<h2>{await getPosts()}</h2>
<button onclick={() => (isOpen = !isOpen)} class="btn">Button</button>
Modal is {isOpen ? 'open' : 'closed'}
