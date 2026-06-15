    /*
    private long courseId;
	private String title;
	private String description;
	private BigDecimal fees;
	private String category;
	private String teacherName;
	private String imageBase64;
    */
    //if the names from json and interface are same,automatically create java object
    export interface Course{
        courseId: number;
        title: string;
        description: string;
        fees: number;
        category: string;
        teacherName: string;
        imageBase64: string;
    }