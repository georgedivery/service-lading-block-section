import { __ } from '@wordpress/i18n';

// Default structure: section-head + section-body( columns(3) ).
export const TEMPLATE = [
	[
		'core/group',
		{ className: 'section-head' },
		[
			[
				'core/heading',
				{
					level: 2,
					placeholder: __( 'Section title…', 'service-lading-block-section' ),
				},
			],
			[
				'core/paragraph',
				{
					placeholder: __( 'Section subtitle…', 'service-lading-block-section' ),
				},
			],
		],
	],
	[
		'core/group',
		{ className: 'section-body' },
		[
			[
				'core/columns',
				{},
				[ 0, 1, 2 ].map( () => [
					'core/column',
					{},
					[
						[ 'core/image', {} ],
						[
							'core/heading',
							{
								level: 3,
								placeholder: __( 'Card title…', 'service-lading-block-section' ),
							},
						],
						[
							'core/paragraph',
							{
								placeholder: __( 'Card text…', 'service-lading-block-section' ),
							},
						],
					],
				] ),
			],
		],
	],
];

