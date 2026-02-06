<?php
$columns = isset( $attributes['columns'] ) ? (int) $attributes['columns'] : 3;
$columns = 2 === $columns ? 2 : 3;
?>

<section <?php echo get_block_wrapper_attributes( array( 'class' => 'has-columns-' . $columns ) ); ?>>
	<?php echo $content; ?>
</section>
 