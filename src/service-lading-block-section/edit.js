import { __ } from '@wordpress/i18n';
import { InnerBlocks, InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, ToggleControl } from '@wordpress/components';

import './editor.scss';
import { TEMPLATE } from './template';

const ROOT_ALLOWED_BLOCKS = [ 'core/group' ];
const getColumns = ( value ) => ( value === 2 ? 2 : 3 );
 
export default function Edit( { attributes, setAttributes } ) {
	const columns = getColumns( attributes?.columns );
	const blockProps = useBlockProps( { className: `has-columns-${ columns }` } );
	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'service-lading-block-section' ) }>
					<ToggleControl
						label={ __( 'Show 3rd column', 'service-lading-block-section' ) }
						checked={ columns === 3 }
						onChange={ ( checked ) =>
							setAttributes( { columns: checked ? 3 : 2 } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				<InnerBlocks
					allowedBlocks={ ROOT_ALLOWED_BLOCKS }
					template={ TEMPLATE }
					templateLock="all"
				/>
			</section>
		</>
	);
}
