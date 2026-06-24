# include <stdio.h>
# include <conio.h>

void main ()
{
	int i,j;
	clrscr();
	for(i=2; i<=8; i++)
	{
		for(i=2; j<=8; j++)
		{
			printf("%d", j);
		}
		printf("\n", j);
	}
	getch();
}
